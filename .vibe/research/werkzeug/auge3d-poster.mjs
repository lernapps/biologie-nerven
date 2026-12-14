// Rendert src/models/auge.glb so, wie der 3D-Betrachter der App es zuerst zeigt (Kamera, Licht und Abstand wie in
// @lernapps/app-templates runtime/explainer/model/viewer.ts): das Poster, vier Prüfbilder (0°, 90°, 180°, 270°) und
// die Marker-Positionen in Prozent des Posters.
//
// Aufruf (im Ordner der App):
//   node .vibe/research/werkzeug/auge3d-poster.mjs [--glb src/models/auge.glb] [--poster src/images/auge-3d-poster.webp]
//        [--pruef <Ordner für die Prüfbilder>] [--browser <Pfad zu chrome-headless-shell>]
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const arg = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`);
  return at >= 0 ? process.argv[at + 1] : fallback;
};
const glb = path.resolve(arg("glb", "src/models/auge.glb"));
const poster = path.resolve(arg("poster", "src/images/auge-3d-poster.webp"));
const pruef = arg("pruef", undefined);
const browserPath = arg(
  "browser",
  "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell",
);
const BREITE = 1200;
const HOEHE = 900;
/** Die Teile mit Marker: Node-Name, deutscher Name, und wo im Poster (Prozent) der Marker etwa sitzen soll. */
const MARKER = [
  ["hornhaut", "Hornhaut", 88, 62],
  ["iris", "Regenbogenhaut (Iris)", 81.5, 39],
  ["linse", "Linse", 76, 51],
  ["glaskoerper", "Glaskörper", 56, 56],
  ["netzhaut", "Netzhaut", 37, 62],
  ["aderhaut", "Aderhaut", 58, 16.5],
  ["lederhaut", "Lederhaut", 58, 88],
  ["sehnerv", "Sehnerv", 21, 36],
];

const three = path.resolve(path.dirname(require.resolve("three")), "..");
const page = `<!doctype html><meta charset="utf-8"><body style="margin:0;background:transparent">
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
const gltf = await new GLTFLoader().loadAsync("/model.glb");
const scene = new THREE.Scene();
scene.add(gltf.scene);
scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.2));
const sun = new THREE.DirectionalLight(0xffffff, 1.6);
sun.position.set(3, 4, 5);
scene.add(sun);
scene.updateMatrixWorld(true);
const ratio = ${BREITE} / ${HOEHE};
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(${BREITE}, ${HOEHE}, false);
document.body.append(renderer.domElement);
const box = new THREE.Box3().setFromObject(gltf.scene);
const bounds = box.getBoundingSphere(new THREE.Sphere());
const size = box.getSize(new THREE.Vector3());
const camera = new THREE.PerspectiveCamera(40, ratio, bounds.radius / 100, bounds.radius * 20);
const slope = Math.tan(((camera.fov / 2) * Math.PI) / 180);
const fit = Math.max(size.y / 2 / slope, size.x / 2 / (slope * ratio)) + size.z / 2;
const seeThrough = (mesh) => mesh.material.transparent && mesh.material.opacity < 0.9;
const meshes = [];
gltf.scene.traverse((child) => { if (child.isMesh) meshes.push(child); });
window.draw = (yaw, pitch = 0.2, background = null) => {
  const distance = fit * 1.05;
  camera.position.set(
    bounds.center.x + Math.sin(yaw) * Math.cos(pitch) * distance,
    bounds.center.y + Math.sin(pitch) * distance,
    bounds.center.z + Math.cos(yaw) * Math.cos(pitch) * distance,
  );
  camera.lookAt(bounds.center);
  camera.updateMatrixWorld();
  scene.background = background === null ? null : new THREE.Color(background);
  renderer.render(scene, camera);
};
window.webp = (quality) => renderer.domElement.toDataURL("image/webp", quality);
// je Teil: der sichtbare Punkt seiner Oberfläche, der dem Wunschort (sonst der Mitte der sichtbaren Punkte) am nächsten liegt
window.markers = (list) => {
  const ray = new THREE.Raycaster();
  const solid = meshes.filter((mesh) => !seeThrough(mesh));
  return list.map(([name, , wishX, wishY]) => {
    const node = gltf.scene.getObjectByName(name);
    const own = [];
    node.traverse((child) => { if (child.isMesh) own.push(child); });
    const seen = [];
    for (const mesh of own) {
      const positions = mesh.geometry.getAttribute("position");
      const step = Math.max(1, Math.floor(positions.count / 1500));
      for (let i = 0; i < positions.count; i += step) {
        const point = new THREE.Vector3().fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld);
        const way = point.clone().sub(camera.position);
        const length = way.length();
        ray.set(camera.position, way.normalize());
        const hit = ray.intersectObjects(solid, false)[0];
        if (hit !== undefined && !own.includes(hit.object) && hit.distance < length * 0.98) continue;
        const at = point.clone().project(camera);
        seen.push({ x: ((at.x + 1) / 2) * 100, y: ((1 - at.y) / 2) * 100, world: point.toArray() });
      }
    }
    if (seen.length === 0) return { name, visible: 0 };
    const mx = wishX ?? seen.reduce((sum, p) => sum + p.x, 0) / seen.length;
    const my = wishY ?? seen.reduce((sum, p) => sum + p.y, 0) / seen.length;
    const best = seen.reduce((a, b) => (Math.hypot(a.x - mx, a.y - my) <= Math.hypot(b.x - mx, b.y - my) ? a : b));
    return { name, visible: seen.length, x: best.x, y: best.y, world: best.world };
  });
};
// wo ein Punkt des Modells im Bild liegt
window.project = (world) => {
  const at = new THREE.Vector3(...world).project(camera);
  return { x: ((at.x + 1) / 2) * 100, y: ((1 - at.y) / 2) * 100 };
};
window.ready = true;
</script>`;

const server = http.createServer((request, response) => {
  const url = decodeURIComponent((request.url ?? "/").split("?")[0]);
  if (url === "/") return response.writeHead(200, { "content-type": "text/html" }).end(page);
  if (url === "/model.glb")
    return response.writeHead(200, { "content-type": "model/gltf-binary" }).end(fs.readFileSync(glb));
  if (url.startsWith("/three/")) {
    const file = path.normalize(path.join(three, url.slice("/three/".length)));
    if (file.startsWith(three) && fs.existsSync(file))
      return response.writeHead(200, { "content-type": "text/javascript" }).end(fs.readFileSync(file));
  }
  response.writeHead(404).end();
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const browser = await chromium.launch({
  executablePath: fs.existsSync(browserPath) ? browserPath : undefined,
  args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
try {
  const tab = await browser.newPage({ viewport: { width: BREITE, height: HOEHE } });
  tab.on("console", (message) => console.log("[Seite]", message.text()));
  tab.on("pageerror", (error) => console.log("[Fehler]", error.message));
  await tab.goto(`http://127.0.0.1:${server.address().port}/`);
  await tab.waitForFunction("window.ready === true", undefined, { timeout: 60000 });
  const save = async (file, quality) => {
    const data = await tab.evaluate((q) => window.webp(q), quality);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, Buffer.from(data.split(",")[1], "base64"));
    return fs.statSync(file).size;
  };
  // das Poster: die erste Ansicht (von vorn, 0,2 rad von oben), durchsichtiger Hintergrund
  await tab.evaluate(() => window.draw(0));
  const bytes = await save(poster, 0.9);
  console.log(`${poster}: ${BREITE}×${HOEHE}, ${(bytes / 1000).toFixed(0)} kB`);
  const markers = await tab.evaluate((list) => window.markers(list), MARKER);
  console.log("\nMarker (Prozent des Posters), je Teil ein sichtbarer Punkt seiner Oberfläche:");
  for (const marker of markers) {
    const text = MARKER.find(([node]) => node === marker.name)[1];
    console.log(
      marker.visible === 0
        ? `# ${marker.name}: im Poster nicht sichtbar`
        : `- { x: ${marker.x.toFixed(1)}, y: ${marker.y.toFixed(1)}, text: ${text}, node: ${marker.name} }   # ${marker.visible} sichtbare Punkte`,
    );
  }
  if (pruef !== undefined) {
    fs.mkdirSync(pruef, { recursive: true });
    for (const grad of [0, 90, 180, 270]) {
      await tab.evaluate((yaw) => window.draw(yaw, 0.2, "#f4f4f1"), (grad * Math.PI) / 180);
      const seen = await tab.evaluate(
        (list) => window.markers(list),
        MARKER.map(([node, name]) => [node, name]),
      );
      const file = path.join(pruef, `auge-${String(grad).padStart(3, "0")}.png`);
      await tab.locator("canvas").screenshot({ path: file });
      console.log(
        `${file}: sichtbar ${seen
          .filter((m) => m.visible > 0)
          .map((m) => `${m.name} (${m.visible})`)
          .join(", ")}`,
      );
    }
    // das Poster mit den Markern darauf, zur Kontrolle
    await tab.evaluate(() => window.draw(0, 0.2, "#f4f4f1"));
    await tab.evaluate((list) => {
      list.forEach((marker, index) => {
        if (marker.visible === 0) return;
        const dot = document.createElement("div");
        dot.textContent = String(index + 1);
        dot.style.cssText = `position:absolute;left:${marker.x}%;top:${marker.y}%;transform:translate(-50%,-50%);width:28px;height:28px;border-radius:50%;background:#1d2a44;color:#fff;font:bold 16px sans-serif;display:flex;align-items:center;justify-content:center;border:2px solid #fff`;
        document.body.append(dot);
      });
    }, markers);
    await tab.screenshot({ path: path.join(pruef, "auge-marker.png") });
  }
} finally {
  await browser.close();
  server.close();
}
