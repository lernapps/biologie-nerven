// Baut src/models/ohr.glb: Mittel- und Innenohr (rechts) aus Z-Anatomy (CC BY-SA 4.0).
//
// Zwei Schritte (im Ordner der App):
//   1. python -I .vibe/research/werkzeug/ohr3d-export.py <Startup.blend aus Z-Anatomy.zip> <Ordner>
//      schreibt je Teil eine OBJ-Datei (braucht Python mit dem Paket bpy, siehe dort).
//   2. node .vibe/research/werkzeug/ohr3d.mjs <Ordner mit den OBJ-Dateien> [--out src/models/ohr.glb]
// Danach: node .vibe/research/werkzeug/ohr3d-poster.mjs (Poster, Prüfbilder, Marker).
//
// Quelle: https://github.com/Z-Anatomy/Models-of-human-anatomy (Z-Anatomy.zip, darin Z-Anatomy/Startup.blend),
// Stand 2026-12-13, Commit 9fbdbc3ac88d0b7ae91f4eece9ed0542edbde0c5.
//
// Schritte hier: OBJ lesen, gleiche Punkte verschweißen, ins glTF-Achsensystem drehen (Y oben, außen = −X, Blick von
// vorn: +Z), zentrieren, auf größte Kante 1 bringen, Normalen rechnen, einfärben, GLB schreiben. Nichts wird vereinfacht.
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const outAt = args.indexOf("--out");
const out = path.resolve(outAt >= 0 ? args[outAt + 1] : "src/models/ohr.glb");
const dir = args.find((arg, index) => !arg.startsWith("--") && (outAt < 0 || index !== outAt + 1));
if (dir === undefined) {
  console.error("Aufruf: node ohr3d.mjs <Ordner mit den OBJ-Dateien> [--out src/models/ohr.glb]");
  process.exit(1);
}

// Die Teile: Node-Name (= Name der OBJ-Datei), deutscher Name, Name in Z-Anatomy, Farbe (RGBA, linear wie in glTF).
// Reihenfolge: erst die festen Teile, dann die durchscheinenden (so zeichnet sie der Betrachter richtig).
const TEILE = [
  { node: "hammer", name: "Hammer", quelle: "Malleus.r", farbe: [0.95, 0.45, 0.02, 1] },
  { node: "amboss", name: "Amboss", quelle: "Incus.r", farbe: [0.05, 0.42, 0.12, 1] },
  { node: "steigbuegel", name: "Steigbügel", quelle: "Stapes.r", farbe: [0.03, 0.2, 0.75, 1] },
  { node: "schnecke", name: "Schnecke", quelle: "Cochlea.r", farbe: [0.42, 0.08, 0.5, 1] },
  { node: "bogengaenge", name: "Vorhof und Bogengänge", quelle: "Vestibule.r", farbe: [0.6, 0.62, 0.68, 0.45] },
  { node: "trommelfell", name: "Trommelfell", quelle: "Tympanic membrane.r", farbe: [0.95, 0.5, 0.45, 0.6] },
];

const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const skalar = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const normiere = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

/** Liest eine OBJ-Datei und verschweißt gleiche Punkte. */
function ladeObj(node) {
  const file = path.join(dir, `${node}.obj`);
  if (!fs.existsSync(file)) throw new Error(`${file} fehlt: erst ohr3d-export.py laufen lassen`);
  const pos = [];
  const tri = [];
  const index = new Map();
  const map = [];
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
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
  return { pos, tri };
}

/** Glatte Normalen, nach dem Winkel gewichtet. */
function normalen(mesh) {
  const sum = mesh.pos.map(() => [0, 0, 0]);
  for (const t of mesh.tri) {
    const p = t.map((v) => mesh.pos[v]);
    const unit = normiere(kreuz(minus(p[1], p[0]), minus(p[2], p[0])));
    for (let k = 0; k < 3; k++) {
      const a = normiere(minus(p[(k + 1) % 3], p[k]));
      const b = normiere(minus(p[(k + 2) % 3], p[k]));
      const angle = Math.acos(Math.max(-1, Math.min(1, skalar(a, b))));
      for (let c = 0; c < 3; c++) sum[t[k]][c] += unit[c] * angle;
    }
  }
  return sum.map(normiere);
}

const kasten = (points) => {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const p of points)
    for (let k = 0; k < 3; k++) {
      min[k] = Math.min(min[k], p[k]);
      max[k] = Math.max(max[k], p[k]);
    }
  return { min, max, mitte: min.map((v, k) => (v + max[k]) / 2), groesse: max.map((v, k) => v - min[k]) };
};

// Z-Anatomy (Blender): Meter, x zur linken Körperseite, −y nach vorn, z nach oben. glTF: X = x (das rechte Ohr hat
// außen bei −X, also links im Bild), Y = z (oben), Z = −y (vorn; dort steht die Kamera der ersten Ansicht).
const DREH = ((process.env.OHR_DREH ?? 0) * Math.PI) / 180;
const drehe = (p) => {
  const [x, y, z] = [p[0], p[2], -p[1]];
  return [x * Math.cos(DREH) + z * Math.sin(DREH), y, -x * Math.sin(DREH) + z * Math.cos(DREH)];
};

const fertig = TEILE.map((teil) => {
  const mesh = ladeObj(teil.node);
  mesh.pos = mesh.pos.map(drehe);
  return { teil, pos: mesh.pos, nor: normalen(mesh), idx: mesh.tri.flat() };
});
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
    generator: "ohr3d.mjs (biologie-nerven)",
    copyright:
      "Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0 (nach BodyParts3D, The Database Center for Life Science); bearbeitet (Auswahl, gedreht, eingefärbt), CC BY-SA 4.0",
  },
  scene: 0,
  scenes: [{ name: "ohr", nodes: fertig.map((_part, i) => i) }],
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
      roughnessFactor: durchsichtig ? 0.35 : 0.6,
    },
    ...(durchsichtig ? { alphaMode: "BLEND" } : {}),
    doubleSided: true,
  });
  gltf.meshes.push({
    name: teil.node,
    primitives: [{ attributes: { POSITION: p - 1, NORMAL: nn - 1 }, indices: ii - 1, material: i, mode: 4 }],
  });
  gltf.nodes.push({ name: teil.node, mesh: i, extras: { de: teil.name, quelle: `Z-Anatomy: ${teil.quelle}` } });
  dreiecke += part.idx.length / 3;
  bericht.push(
    `${teil.node.padEnd(13)} ${String(part.idx.length / 3).padStart(6)} Dreiecke  ${String(part.pos.length).padStart(6)} Punkte  (${teil.quelle})`,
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
  `${out}: ${(fs.statSync(out).size / 1000).toFixed(0)} kB, Maßstab 1 Einheit = ${(1000 / faktor).toFixed(2)} mm, Kasten ${alles.groesse.map((v) => (v * faktor).toFixed(2)).join(" × ")}`,
);
