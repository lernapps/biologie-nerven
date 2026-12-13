// Baut src/models/auge.glb: ein aufgeschnittenes 3D-Modell des rechten Auges aus BodyParts3D (DBCLS, CC BY 4.0).
//
// Aufruf (im Ordner der App):
//   node .vibe/research/werkzeug/auge3d.mjs <Ordner mit den FJ####.obj> [<zweiter Ordner> ...] [--out src/models/auge.glb]
//
// Die OBJ-Dateien stammen aus https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/
//   isa_BP3D_4.0_obj_99.zip     (enthält alle Teile des Auges, auch Sehnerv FJ1364/FJ1819 und Netzhaut FJ1367)
//   partof_BP3D_4.0_obj_99.zip  (enthält das Auge ohne Sehnerv und ohne Netzhaut)
// Die ZIP-Dateien sind fremde Daten: in einem eigenen leeren Ordner entpacken; dieses Skript liest sie nur als Text.
//
// Schritte: OBJ lesen, Punkte verschweißen, größtes zusammenhängendes Stück behalten (rechtes Auge), vereinfachen
// (meshoptimizer aus three.js), ins glTF-Achsensystem drehen (Y oben, Hornhaut bei +X, Blick von der Schläfenseite +Z),
// die Hälfte zur Kamera hin abschneiden und die Schnittfläche schließen, Sehnerv kürzen, Normalen rechnen, GLB schreiben.
// Danach: node .vibe/research/werkzeug/auge3d-poster.mjs (Poster, Prüfbilder, Marker).
import fs from "node:fs";
import path from "node:path";
import { ShapeUtils, Vector2 } from "three";
import { MeshoptSimplifier } from "three/examples/jsm/libs/meshopt_simplifier.module.js";

const args = process.argv.slice(2);
const outAt = args.indexOf("--out");
const out = path.resolve(outAt >= 0 ? args[outAt + 1] : "src/models/auge.glb");
const dirs = args.filter((arg, index) => !arg.startsWith("--") && (outAt < 0 || index !== outAt + 1));
if (dirs.length === 0) {
  console.error("Aufruf: node auge3d.mjs <Ordner mit FJ####.obj> [weitere Ordner] [--out src/models/auge.glb]");
  process.exit(1);
}

// Die Teile: Node-Name, Quelldateien (BodyParts3D 4.0), Zieldreiecke je Datei vor dem Schnitt (0 = nicht vereinfachen),
// Farbe (RGBA, linear wie in glTF), ob das Teil aufgeschnitten wird.
const TEILE = [
  { node: "lederhaut", name: "Lederhaut", dateien: [["FJ1368", 22000]], farbe: [1, 1, 0.96, 1], schnitt: true },
  {
    node: "aderhaut",
    name: "Aderhaut",
    dateien: [
      ["FJ1337", 15000],
      ["FJ1336", 4000],
    ],
    farbe: [0.27, 0.02, 0.035, 1],
    schnitt: true,
  },
  { node: "netzhaut", name: "Netzhaut", dateien: [["FJ1367", 13000]], farbe: [1.0, 0.2, 0.02, 1], schnitt: true },
  {
    node: "glaskoerper",
    name: "Glaskörper",
    dateien: [["FJ1382", 0]],
    farbe: [0.6, 0.85, 0.9, 0.3],
    schnitt: true,
    nachInnen: 0.3,
  },
  { node: "linse", name: "Linse", dateien: [["FJ1356", 0]], farbe: [1.0, 0.9, 0.5, 1], schnitt: false },
  {
    node: "zonulafasern",
    name: "Zonulafasern",
    dateien: [["FJ1371", 3000]],
    farbe: [0.45, 0.45, 0.5, 1],
    schnitt: true,
  },
  { node: "iris", name: "Regenbogenhaut (Iris)", dateien: [["FJ1348", 0]], farbe: [0.03, 0.13, 0.4, 1], schnitt: true },
  { node: "hornhaut", name: "Hornhaut", dateien: [["FJ1340", 0]], farbe: [0.35, 0.65, 0.95, 0.5], schnitt: true },
  {
    node: "sehnerv",
    name: "Sehnerv",
    // FJ1819 gehört auch zum rechten Sehnerv, ragt im Datensatz aber weit in den Glaskörper: nicht benutzt
    dateien: [["FJ1364", 0]],
    farbe: [0.9, 0.6, 0.02, 1],
    schnitt: false,
    nerv: true,
  },
];
/** Wie weit der Sehnerv hinter dem Auge bleibt, in mm ab der Augenmitte nach hinten. */
const NERV_LAENGE = 21;
/** Ab wo der Sehnerv mit aufgeschnitten wird: so viele mm vor dem hintersten Punkt der Lederhaut. */
const NERV_WAND = 0.2;

// ---------- Netze: { pos: [[x,y,z]...], tri: [[a,b,c]...] } ----------

function findeDatei(id) {
  for (const dir of dirs) {
    const file = path.join(dir, `${id}.obj`);
    if (fs.existsSync(file)) return file;
  }
  throw new Error(`${id}.obj liegt in keinem der Ordner ${dirs.join(", ")}`);
}

/** Liest eine OBJ-Datei, verschweißt gleiche Punkte, behält das größte zusammenhängende Stück. */
function ladeObj(id) {
  const pos = [];
  const tri = [];
  const index = new Map();
  const map = [];
  for (const line of fs.readFileSync(findeDatei(id), "utf8").split("\n")) {
    if (line.startsWith("v ")) {
      const p = line.trim().split(/\s+/);
      const key = `${p[1]},${p[2]},${p[3]}`;
      let at = index.get(key);
      if (at === undefined) {
        at = pos.length;
        index.set(key, at);
        pos.push([Number(p[1]), Number(p[2]), Number(p[3])]);
      }
      map.push(at);
    } else if (line.startsWith("f ")) {
      const p = line
        .trim()
        .split(/\s+/)
        .slice(1)
        .map((s) => map[parseInt(s, 10) - 1]);
      for (let i = 1; i < p.length - 1; i++) {
        if (p[0] !== p[i] && p[i] !== p[i + 1] && p[0] !== p[i + 1]) tri.push([p[0], p[i], p[i + 1]]);
      }
    }
  }
  // größtes Stück
  const parent = pos.map((_p, i) => i);
  const find = (a) => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]];
      a = parent[a];
    }
    return a;
  };
  for (const [a, b, c] of tri) {
    parent[find(a)] = find(b);
    parent[find(c)] = find(b);
  }
  const count = new Map();
  for (const t of tri) count.set(find(t[0]), (count.get(find(t[0])) ?? 0) + 1);
  const best = [...count.entries()].sort((a, b) => b[1] - a[1])[0][0];
  return kompakt({ pos, tri: tri.filter((t) => find(t[0]) === best) });
}

/** Wirft unbenutzte Punkte weg. */
function kompakt(mesh) {
  const map = new Map();
  const pos = [];
  const tri = mesh.tri.map((t) =>
    t.map((v) => {
      let at = map.get(v);
      if (at === undefined) {
        at = pos.length;
        map.set(v, at);
        pos.push(mesh.pos[v]);
      }
      return at;
    }),
  );
  return { pos, tri };
}

/** Vereinfacht auf etwa `ziel` Dreiecke (Kanten zusammenziehen, meshoptimizer). */
function vereinfache(mesh, ziel) {
  if (ziel <= 0 || mesh.tri.length <= ziel) return mesh;
  const indices = new Uint32Array(mesh.tri.flat());
  const positions = new Float32Array(mesh.pos.flat());
  const [result] = MeshoptSimplifier.simplify(indices, positions, 3, ziel * 3, 0.01);
  const tri = [];
  for (let i = 0; i < result.length; i += 3) tri.push([result[i], result[i + 1], result[i + 2]]);
  return kompakt({ pos: mesh.pos, tri });
}

function verbinde(meshes) {
  const pos = [];
  const tri = [];
  for (const mesh of meshes) {
    const offset = pos.length;
    pos.push(...mesh.pos);
    for (const t of mesh.tri) tri.push([t[0] + offset, t[1] + offset, t[2] + offset]);
  }
  return { pos, tri };
}

/**
 * Schneidet ein geschlossenes Netz an der Ebene n·p = d: behält die Seite n·p < d. Gibt die Oberfläche und die
 * Schnittfläche (Deckel, eben, nach +n gerichtet) getrennt zurück.
 */
function schneide(mesh, n, d) {
  const side = mesh.pos.map((p) => {
    const s = n[0] * p[0] + n[1] * p[1] + n[2] * p[2] - d;
    return Math.abs(s) < 1e-6 ? -1e-6 : s;
  });
  const pos = mesh.pos.slice();
  const tri = [];
  const cutAt = new Map();
  const segments = [];
  const cut = (a, b) => {
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;
    let at = cutAt.get(key);
    if (at === undefined) {
      const t = side[a] / (side[a] - side[b]);
      at = pos.length;
      pos.push([0, 1, 2].map((k) => mesh.pos[a][k] + (mesh.pos[b][k] - mesh.pos[a][k]) * t));
      cutAt.set(key, at);
    }
    return at;
  };
  for (const t of mesh.tri) {
    const inside = t.map((v) => side[v] < 0);
    const count = inside.filter(Boolean).length;
    if (count === 3) tri.push(t);
    else if (count === 1) {
      const i = inside.indexOf(true);
      const [a, b, c] = [t[i], t[(i + 1) % 3], t[(i + 2) % 3]];
      const ab = cut(a, b);
      const ac = cut(a, c);
      tri.push([a, ab, ac]);
      segments.push([ab, ac]);
    } else if (count === 2) {
      const i = inside.indexOf(false);
      const [c, a, b] = [t[i], t[(i + 1) % 3], t[(i + 2) % 3]];
      const bc = cut(b, c);
      const ac = cut(a, c);
      tri.push([a, b, bc], [a, bc, ac]);
      segments.push([bc, ac]);
    }
  }
  // die Schnittkanten zu geschlossenen Linien ketten
  const next = new Map();
  for (const [a, b] of segments) {
    if (a === b) continue;
    if (!next.has(a)) next.set(a, []);
    if (!next.has(b)) next.set(b, []);
    next.get(a).push(b);
    next.get(b).push(a);
  }
  const used = new Set();
  const loops = [];
  for (const start of next.keys()) {
    if (used.has(start)) continue;
    const loop = [start];
    used.add(start);
    let at = start;
    for (;;) {
      const to = next.get(at).find((v) => !used.has(v));
      if (to === undefined) break;
      used.add(to);
      loop.push(to);
      at = to;
    }
    if (loop.length >= 3) loops.push(loop);
  }
  // in die Ebene legen (u, v) und mit Löchern in Dreiecke teilen
  const helper = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const u = normiere(kreuz(helper, n));
  const v = kreuz(n, u);
  const flat = (i) => new Vector2(skalar(pos[i], u), skalar(pos[i], v));
  const polys = loops
    .map((loop) => ({ loop, pts: loop.map(flat) }))
    .filter((poly) => Math.abs(ShapeUtils.area(poly.pts)) > 1e-4);
  const contains = (pts, p) => {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      if (
        pts[i].y > p.y !== pts[j].y > p.y &&
        p.x < ((pts[j].x - pts[i].x) * (p.y - pts[i].y)) / (pts[j].y - pts[i].y) + pts[i].x
      )
        inside = !inside;
    }
    return inside;
  };
  for (const poly of polys) {
    poly.around = polys.filter((other) => other !== poly && contains(other.pts, poly.pts[0]));
    poly.depth = poly.around.length;
  }
  const cap = { pos: [], tri: [] };
  for (const outer of polys.filter((poly) => poly.depth % 2 === 0)) {
    const holes = polys.filter((poly) => poly.depth === outer.depth + 1 && poly.around.includes(outer));
    const faces = ShapeUtils.triangulateShape(
      outer.pts,
      holes.map((hole) => hole.pts),
    );
    const all = [outer, ...holes].flatMap((poly) => poly.loop);
    const pts = [outer, ...holes].flatMap((poly) => poly.pts);
    const offset = cap.pos.length;
    cap.pos.push(...all.map((i) => pos[i]));
    for (const [a, b, c] of faces) {
      // nach +n gerichtet: in (u, v) gegen den Uhrzeigersinn, denn u × v = n
      const area = (pts[b].x - pts[a].x) * (pts[c].y - pts[a].y) - (pts[c].x - pts[a].x) * (pts[b].y - pts[a].y);
      if (Math.abs(area) < 1e-9) continue;
      cap.tri.push(area > 0 ? [a + offset, b + offset, c + offset] : [a + offset, c + offset, b + offset]);
    }
  }
  return { flaeche: kompakt({ pos, tri }), deckel: cap };
}

const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const skalar = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const normiere = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

/** Glatte Normalen (nach Fläche und Winkel gewichtet) oder eine feste Normale für einen ebenen Deckel. */
function normalen(mesh, fest) {
  if (fest !== undefined) return mesh.pos.map(() => fest);
  const sum = mesh.pos.map(() => [0, 0, 0]);
  for (const t of mesh.tri) {
    const p = t.map((v) => mesh.pos[v]);
    const face = kreuz(minus(p[1], p[0]), minus(p[2], p[0]));
    const unit = normiere(face);
    for (let k = 0; k < 3; k++) {
      const a = normiere(minus(p[(k + 1) % 3], p[k]));
      const b = normiere(minus(p[(k + 2) % 3], p[k]));
      const angle = Math.acos(Math.max(-1, Math.min(1, skalar(a, b))));
      for (let c = 0; c < 3; c++) sum[t[k]][c] += unit[c] * angle;
    }
  }
  return sum.map(normiere);
}

// ---------- Bau ----------

await MeshoptSimplifier.ready;

// BodyParts3D: mm, x nach links im Körper, y nach hinten, z nach oben. glTF: X = −y (Hornhaut bei +X), Y = z (oben),
// Z = −x (zur Schläfe des rechten Auges, dort steht die Kamera der ersten Ansicht).
const drehe = (p) => [-p[1], p[2], -p[0]];

// die Mitte des Auges: die Mitte der Lederhaut; die Schnittebene geht durch die Mitte der Linse (Sehachse)
const roh = new Map();
for (const teil of TEILE) for (const [id] of teil.dateien) roh.set(id, ladeObj(id));
const kasten = (points) => {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const p of points)
    for (let k = 0; k < 3; k++) {
      min[k] = Math.min(min[k], p[k]);
      max[k] = Math.max(max[k], p[k]);
    }
  return {
    min,
    max,
    mitte: min.map((value, k) => (value + max[k]) / 2),
    groesse: max.map((value, k) => value - min[k]),
  };
};
const auge = kasten(roh.get("FJ1368").pos.map(drehe));
const linse = kasten(roh.get("FJ1356").pos.map(drehe));
const schnittZ = linse.mitte[2];

const fertig = [];
for (const teil of TEILE) {
  const stuecke = [];
  for (const [id, ziel] of teil.dateien) {
    let mesh = vereinfache(roh.get(id), ziel);
    mesh = { pos: mesh.pos.map(drehe), tri: mesh.tri };
    if (teil.nachInnen) {
      // etwas kleiner, damit die Oberfläche nicht in der Nachbarschicht liegt (sonst fleckig)
      const n = normalen(mesh);
      mesh = { pos: mesh.pos.map((p, i) => p.map((value, k) => value - n[i][k] * teil.nachInnen)), tri: mesh.tri };
    }
    if (teil.nerv) {
      // der Sehnerv: hinten eben abgeschnitten und verschlossen; das Stück in der Augenwand wie die Wand
      // aufgeschnitten (0,08 mm vor der Schnittfläche, damit man ihn dort sieht), das Stück hinter dem Auge bleibt ganz
      const hinten = schneide(mesh, [-1, 0, 0], -(auge.mitte[0] - NERV_LAENGE));
      stuecke.push({ mesh: hinten.deckel, fest: [-1, 0, 0] });
      const wand = auge.min[0] + NERV_WAND;
      const aussen = schneide(hinten.flaeche, [1, 0, 0], wand);
      stuecke.push({ mesh: aussen.flaeche }, { mesh: aussen.deckel, fest: [1, 0, 0] });
      const innen = schneide(schneide(mesh, [-1, 0, 0], -wand).flaeche, [0, 0, 1], schnittZ + 0.08);
      stuecke.push({ mesh: innen.flaeche }, { mesh: innen.deckel, fest: [0, 0, 1] });
    } else if (teil.schnitt) {
      const { flaeche, deckel } = schneide(mesh, [0, 0, 1], schnittZ);
      stuecke.push({ mesh: flaeche }, { mesh: deckel, fest: [0, 0, 1] });
    } else stuecke.push({ mesh });
  }
  const pos = [];
  const nor = [];
  const idx = [];
  for (const { mesh, fest } of stuecke) {
    const offset = pos.length;
    pos.push(...mesh.pos);
    nor.push(...normalen(mesh, fest));
    for (const t of mesh.tri) idx.push(t[0] + offset, t[1] + offset, t[2] + offset);
  }
  fertig.push({ teil, pos, nor, idx });
}

// zentrieren und auf Größe 1 bringen (längste Kante des Kastens)
const alles = kasten(fertig.flatMap((part) => part.pos));
const faktor = 1 / Math.max(...alles.groesse);
for (const part of fertig) part.pos = part.pos.map((p) => p.map((value, k) => (value - alles.mitte[k]) * faktor));

// ---------- GLB schreiben ----------

const chunks = [];
let length = 0;
const push = (typed) => {
  const bytes = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength);
  const at = length;
  chunks.push(bytes);
  length += bytes.length;
  const pad = (4 - (length % 4)) % 4;
  if (pad > 0) {
    chunks.push(Buffer.alloc(pad));
    length += pad;
  }
  return { byteOffset: at, byteLength: bytes.length };
};
const gltf = {
  asset: {
    version: "2.0",
    generator: "auge3d.mjs (biologie-nerven)",
    copyright:
      "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International; bearbeitet (vereinfacht, aufgeschnitten, eingefärbt), CC BY-SA 4.0",
  },
  scene: 0,
  scenes: [{ name: "auge", nodes: fertig.map((_part, i) => i) }],
  nodes: [],
  meshes: [],
  materials: [],
  accessors: [],
  bufferViews: [],
  buffers: [],
};
let dreiecke = 0;
const bericht = [];
fertig.forEach((part, i) => {
  const { teil } = part;
  const positions = new Float32Array(part.pos.flat());
  const normals = new Float32Array(part.nor.flat());
  const indices = part.pos.length < 65536 ? new Uint16Array(part.idx) : new Uint32Array(part.idx);
  const box = kasten(part.pos);
  const view = (typed, target) => gltf.bufferViews.push({ buffer: 0, ...push(typed), target }) - 1;
  const p = gltf.accessors.push({
    bufferView: view(positions, 34962),
    componentType: 5126,
    count: part.pos.length,
    type: "VEC3",
    min: box.min.map((value) => Math.fround(value) - 1e-6),
    max: box.max.map((value) => Math.fround(value) + 1e-6),
  });
  const nn = gltf.accessors.push({
    bufferView: view(normals, 34962),
    componentType: 5126,
    count: part.nor.length,
    type: "VEC3",
  });
  const ii = gltf.accessors.push({
    bufferView: view(indices, 34963),
    componentType: indices instanceof Uint16Array ? 5123 : 5125,
    count: part.idx.length,
    type: "SCALAR",
  });
  const durchsichtig = teil.farbe[3] < 1;
  gltf.materials.push({
    name: teil.node,
    pbrMetallicRoughness: {
      baseColorFactor: teil.farbe,
      metallicFactor: 0,
      roughnessFactor: durchsichtig ? 0.25 : 0.7,
    },
    ...(durchsichtig ? { alphaMode: "BLEND" } : {}),
    doubleSided: !durchsichtig,
  });
  gltf.meshes.push({
    name: teil.node,
    primitives: [{ attributes: { POSITION: p - 1, NORMAL: nn - 1 }, indices: ii - 1, material: i, mode: 4 }],
  });
  gltf.nodes.push({
    name: teil.node,
    mesh: i,
    extras: { de: teil.name, quelle: teil.dateien.map(([id]) => `${id}.obj`).join(", ") },
  });
  dreiecke += part.idx.length / 3;
  bericht.push(
    `${teil.node.padEnd(13)} ${String(part.idx.length / 3).padStart(6)} Dreiecke  ${String(part.pos.length).padStart(6)} Punkte  (${teil.dateien.map(([id]) => id).join(", ")})`,
  );
});
gltf.buffers.push({ byteLength: length });
let json = Buffer.from(JSON.stringify(gltf), "utf8");
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
const bin = Buffer.concat(chunks);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
const chunkHeader = (size, type) => {
  const b = Buffer.alloc(8);
  b.writeUInt32LE(size, 0);
  b.writeUInt32LE(type, 4);
  return b;
};
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(
  out,
  Buffer.concat([header, chunkHeader(json.length, 0x4e4f534a), json, chunkHeader(bin.length, 0x004e4942), bin]),
);
console.log(bericht.join("\n"));
console.log(`gesamt        ${String(dreiecke).padStart(6)} Dreiecke`);
console.log(
  `${out}: ${(fs.statSync(out).size / 1000).toFixed(0)} kB, Maßstab 1 Einheit = ${(1 / faktor).toFixed(2)} mm`,
);
