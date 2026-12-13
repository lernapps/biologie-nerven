// Erzeugt die Ebenen Nerven und Hormone des Körperumrisses (eigene Zeichnung, CC BY-SA 4.0, Oliver Jägle):
// koerper-nerven.svg, koerper-hormone.svg, die beiden *-mit-umriss.svg und die Gruppen in koerper-gesamt.svg.
// Aufruf: node .vibe/research/werkzeug/ebenen-nerven-hormone.mjs   (danach zeichnung.mjs für KoerperumrissZeichnung.ts)
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const bilder = resolve(dirname(fileURLToPath(import.meta.url)), "../../../src/images");
const NE = { linie: "#3d4a5c", flaeche: "#d5dbe5" };
const HO = { linie: "#6b5a00", flaeche: "#f4e88a", hell: "#fbf7d9" };

/**
 * Spiegelt einen Pfad an der Körpermitte (x -> 400 - x) und verschiebt ihn um dy nach unten.
 * Nur absolute Befehle M, L, C, Q (Paare) und V (nur y) sowie Z.
 */
function spiegel(d, dy = 0) {
  const r = (v) => String(Math.round(v * 10) / 10);
  return d.replace(/([MLCQV])([^MLCQVZ]*)/g, (_, b, zahlen) => {
    const z = zahlen
      .trim()
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number);
    if (b === "V") return b + z.map((y) => r(y + dy)).join(" ");
    return b + z.map((v, i) => (i % 2 === 0 ? r(400 - v) : r(v + dy))).join(" ");
  });
}
/** Ein Pfad und sein Spiegelbild als ein Pfad. */
const paar = (d) => d + spiegel(d);

// ---------- Nerven ----------
/** Muster des Kleinhirns: feine Querlinien auf heller Fläche. */
const neMuster = (p) =>
  `<pattern id="${p}blaetter" width="6" height="2.6" patternUnits="userSpaceOnUse"><rect width="6" height="2.6" fill="${NE.flaeche}"/><path d="M0 1.3H6" stroke="${NE.linie}" stroke-width="0.7"/></pattern>`;

function nerven(p) {
  /** Nerv: dünne durchgezogene Linie auf heller Hülle. */
  const nerv = (d, w) =>
    `<path d="${d}" fill="none" stroke="${NE.flaeche}" stroke-width="${w + 2.6}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${NE.linie}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  /** Knoten an Verzweigungen: kleine helle Kreise mit dunklem Rand. */
  const knoten = (punkte, r) =>
    punkte
      .map(
        ([x, y]) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${NE.flaeche}" stroke="${NE.linie}" stroke-width="1.2"/>`,
      )
      .join("");
  const beide = (punkte) =>
    punkte.flatMap(([x, y]) => [
      [x, y],
      [400 - x, y],
    ]);

  // Rumpfnerven: Paare zwischen den Rippen, kurze Paare in der Lende
  const rumpfY = [214, 232, 250, 268, 286, 304];
  const rumpf = rumpfY.map((y) => `M200 ${y}C212 ${y + 1} 228 ${y + 5} 244 ${y + 13}`).join("");
  const lende = "M200 326C210 328 220 334 228 343M200 350C210 352 218 358 225 367M200 374C208 376 215 381 221 389";
  // Armgeflecht: fünf Wurzeln aus dem Halsmark laufen an der Schulter zusammen
  const geflecht =
    "M200 172C214 180 232 196 246 211M200 180C214 187 232 200 246 211M200 188C214 193 234 204 246 211M200 196C216 200 234 207 246 211M200 204C216 205 234 208 246 211";
  // Armnerv: unter dem Schultergelenk durch, außen am Oberarm, am Ellbogen zwei Hauptäste bis in die Hand
  const arm =
    "M246 211C258 215 268 226 276 238C282 247 287 254 291 264L322 353" +
    "M322 353L338 402L351 452C354 464 358 472 362 480L372 498M362 480L378 506" +
    "M322 353C316 362 314 372 316 384L334 452C337 464 341 474 346 484L352 522M346 484L361 530M346 484L368 520";
  // Beingeflecht und Ischiasnerv: außen am Oberschenkel, am Knie Teilung in zwei Äste
  const beinGeflecht =
    "M200 398C210 404 220 426 226 446M200 410C208 416 218 432 226 446M200 422C208 427 216 436 226 446M200 434C208 437 216 440 226 446";
  const bein =
    "M226 446C236 454 244 466 247 482C250 500 251 530 251 560L249 630" +
    "M249 630C251 650 252 690 251 720C250 740 249 755 247 768" +
    "M249 630C240 645 229 660 227 690L228 800C228 820 230 832 234 842L224 858M234 842L236 860M234 842L247 858";

  return (
    // Kleinhirn (zwei Hälften unter dem Großhirn) und Hirnstamm
    `<path d="${paar("M202 80C212 78 227 80 229 87C230 94 219 98 211 96C205 95 202 90 202 80Z")}" fill="url(#${p}blaetter) ${NE.flaeche}" stroke="${NE.linie}" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<path d="M195 80C195 100 196.5 130 197 152L203 152C203.5 130 205 100 205 80Z" fill="${NE.flaeche}" stroke="${NE.linie}" stroke-width="1.5" stroke-linejoin="round"/>` +
    // Sehnerven (kurze Fortsätze zu den Augen) und je ein Gesichtsnerv
    nerv(paar("M196 91L188 96M196 120C190 122 186 126 182 131M186 126L179 124"), 1.3) +
    // Großhirn: zwei Hälften mit Längsspalte und Furchen
    `<path d="M200 43C208 38 222 41 228 52C234 62 234 73 229 79C224 85 210 86 200 83C190 86 176 85 171 79C166 73 166 62 172 52C178 41 192 38 200 43Z" fill="${NE.flaeche}" stroke="${NE.linie}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<path d="M200 43V83${paar(
      "M205 53C210 49 213 57 219 53C222 51 225 54 227 53M213 44C214 48 219 47 221 51M206 63C211 59 216 68 222 63C225 61 228 64 231 63M205 73C210 69 214 78 220 74C223 72 226 75 229 74",
    )}" fill="none" stroke="${NE.linie}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>` +
    // Nerven des Rumpfes, der Arme und der Beine
    nerv(paar(rumpf + lende), 1.5) +
    nerv(paar(geflecht + beinGeflecht), 1.5) +
    nerv(paar(arm), 2) +
    nerv(paar(bein), 2.2) +
    // Rückenmark: dunkler Strang mit hellem Kern, darunter die Nervenwurzeln der Lende als feine Linie
    nerv("M200 352V436", 1.5) +
    `<path d="M200 152V352" fill="none" stroke="${NE.linie}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M200 152V352" fill="none" stroke="${NE.flaeche}" stroke-width="2.4" stroke-linecap="round"/>` +
    // Knoten: am Rückenmark je Nervenpaar, an Geflechten und Teilungen
    knoten(
      [...[172, 180, 188, 196, 204], ...rumpfY, 326, 350, 374, 398, 410, 422, 434].map((y) => [200, y]),
      2,
    ) +
    knoten(
      beide([
        [246, 211],
        [322, 353],
        [362, 480],
        [346, 484],
        [226, 446],
        [249, 630],
        [234, 842],
      ]),
      3.2,
    )
  );
}

// ---------- Hormone ----------
/** Muster der Drüsen: kleine Tropfen auf heller Fläche. */
const hoMuster = (p) => {
  const tropfen = (x, y) =>
    `M${x} ${y}C${x + 0.9} ${y + 1.6} ${x + 1.5} ${y + 2.3} ${x + 1.5} ${y + 3.1}A1.5 1.5 0 0 1 ${x - 1.5} ${y + 3.1}C${x - 1.5} ${y + 2.3} ${x - 0.9} ${y + 1.6} ${x} ${y}Z`;
  return `<pattern id="${p}tropfen" width="7" height="10" patternUnits="userSpaceOnUse"><rect width="7" height="10" fill="${HO.flaeche}"/><path d="${tropfen(1.8, 0.4)}${tropfen(5.3, 5.4)}" fill="${HO.linie}"/></pattern>`;
};

function hormone(p) {
  const druese = (d) =>
    `<path d="${d}" fill="url(#${p}tropfen) ${HO.flaeche}" stroke="${HO.linie}" stroke-width="2" stroke-linejoin="round"/>`;
  const niere =
    "M222 325C230 323 236 332 236 345C236 358 231 369 223 369C217 369 214 363 216 357C217 353 220 351 220 347C220 343 216 340 215 336C214 331 217 326 222 325Z";
  const nebenniere =
    "M212 331C212 319 218 312 225 312C232 312 238 319 238 329C234 324 230 322 225 322C220 322 216 326 212 331Z";
  return (
    // Gehirn nur als gestrichelte Orientierungslinie, Nieren als helle Orientierungsflächen
    `<path d="M200 43C208 38 222 41 228 52C234 62 234 73 229 79C224 85 210 86 200 83C190 86 176 85 171 79C166 73 166 62 172 52C178 41 192 38 200 43Z" fill="none" stroke="${HO.linie}" stroke-width="1" stroke-dasharray="2 3"/>` +
    `<path d="${niere}${spiegel(niere, 5)}" fill="${HO.hell}" stroke="${HO.linie}" stroke-width="1" stroke-dasharray="2 2.5" stroke-linejoin="round"/>` +
    // Hypothalamus (kleine Kappe am Hirnansatz) mit Stiel und Hypophyse
    `<path d="M192 86C193 80 207 80 208 86Z" fill="${HO.flaeche}" stroke="${HO.linie}" stroke-width="1.6" stroke-linejoin="round"/>` +
    `<path d="M200 86V90" fill="none" stroke="${HO.linie}" stroke-width="2"/>` +
    `<circle cx="200" cy="94" r="4.6" fill="${HO.flaeche}" stroke="${HO.linie}" stroke-width="2"/>` +
    `<circle cx="200" cy="94" r="1.5" fill="${HO.linie}"/>` +
    // Schilddrüse: Schmetterlingsform am Hals
    druese(
      "M200 181C203 179 205 172 210 170C215 168 217 177 216 185C215 192 208 195 204 191C202 189 201 188 200 188C199 188 198 189 196 191C192 195 185 192 184 185C183 177 185 168 190 170C195 172 197 179 200 181Z",
    ) +
    // Nebennieren: Kappen oben auf den Nieren
    druese(nebenniere) +
    druese(spiegel(nebenniere, 5)) +
    // Bauchspeicheldrüse: länglich, quer im Oberbauch, Kopf links im Bild
    druese(
      "M189 357C189 350 196 346 204 348C212 350 222 353 232 351C240 349 247 344 252 346C256 348 254 355 249 358C241 363 228 366 216 366C208 366 204 369 198 368C193 367 189 363 189 357Z",
    )
  );
}

// ---------- Dateien ----------
const umriss = readFileSync(resolve(bilder, "koerper-umriss.svg"), "utf8").match(/<g id="ebene-umriss">.*<\/g>/)[0];
const datei = (p, titel, beschr, defs, gruppen) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 900" role="img" aria-labelledby="${p}titel ${p}beschr">\n` +
  `<title id="${p}titel">${titel}</title>\n<desc id="${p}beschr">${beschr}</desc>\n<defs>${defs}</defs>\n${gruppen.join("\n")}\n</svg>\n`;
const g = (id, inhalt) => `<g id="ebene-${id}">${inhalt}</g>`;

const neBeschr =
  "Das Gehirn liegt im Kopf: oben das Großhirn mit Furchen, darunter das Kleinhirn und der Hirnstamm. Vom Hirnstamm führt das Rückenmark in der Mitte des Rückens nach unten bis zur Lende. Vom Rückenmark gehen paarweise Nerven ab: in den Rumpf, über ein Geflecht an der Schulter in Arme und Hände und über ein Geflecht im Becken als Ischiasnerv in Beine und Füße. An den Verzweigungen sitzen kleine Kreise.";
const hoBeschr =
  "Vier Hormondrüsen: die kleine Hypophyse mit dem Hypothalamus unten am Gehirn, die Schilddrüse in Schmetterlingsform vorn am Hals, die zwei Nebennieren als Kappen oben auf den Nieren und die längliche Bauchspeicheldrüse quer im Oberbauch. Das Gehirn und die Nieren sind nur hell zur Orientierung gezeichnet.";

writeFileSync(
  resolve(bilder, "koerper-nerven.svg"),
  datei("ne-", "Nervensystem des Menschen", neBeschr, neMuster("ne-"), [g("nerven", nerven("ne-"))]),
);
writeFileSync(
  resolve(bilder, "koerper-nerven-mit-umriss.svg"),
  datei(
    "neu-",
    "Nervensystem des Menschen im Körperumriss",
    `Körperumriss von vorn. Darin: ${neBeschr}`,
    neMuster("neu-"),
    [umriss, g("nerven", nerven("neu-"))],
  ),
);
writeFileSync(
  resolve(bilder, "koerper-hormone.svg"),
  datei("ho-", "Hormondrüsen des Menschen", hoBeschr, hoMuster("ho-"), [g("hormone", hormone("ho-"))]),
);
writeFileSync(
  resolve(bilder, "koerper-hormone-mit-umriss.svg"),
  datei(
    "hou-",
    "Hormondrüsen des Menschen im Körperumriss",
    `Körperumriss von vorn. Darin: ${hoBeschr}`,
    hoMuster("hou-"),
    [umriss, g("hormone", hormone("hou-"))],
  ),
);

// koerper-gesamt.svg: Muster ergänzen, die Gruppe Nerven füllen, die Gruppe Hormone als oberste setzen,
// Titel und Beschreibung anpassen. Mehrfach ausführbar.
const gesamtPfad = resolve(bilder, "koerper-gesamt.svg");
let gesamt = readFileSync(gesamtPfad, "utf8");
gesamt = gesamt
  .replace(/<pattern id="ge-(ne|ho)-[^"]*".*?<\/pattern>/g, "")
  .replace("</defs>", `${neMuster("ge-ne-")}${hoMuster("ge-ho-")}</defs>`)
  .replace(/<g id="ebene-hormone"(\/>|>.*<\/g>)\n/, "")
  .replace(
    /<g id="ebene-nerven"(\/>|>.*<\/g>)\n/,
    `${g("nerven", nerven("ge-ne-"))}\n${g("hormone", hormone("ge-ho-"))}\n`,
  )
  .replace(
    /<title id="ge-titel">.*<\/title>/,
    `<title id="ge-titel">Körper des Menschen mit Skelett, Muskeln, Verdauungsorganen, Atmungsorganen, Kreislauf, Nervensystem und Hormondrüsen</title>`,
  )
  .replace(
    /<desc id="ge-beschr">.*<\/desc>/,
    `<desc id="ge-beschr">Körperumriss von vorn mit sieben übereinander liegenden Ebenen: Skelett, Muskeln, Verdauungsorgane, Atmungsorgane (Luftröhre, Lunge, Zwerchfell), Kreislauf (Herz und Blutgefäße), Nervensystem (Gehirn, Rückenmark, Nerven) und Hormondrüsen (Hypophyse, Schilddrüse, Nebennieren, Bauchspeicheldrüse). Die Ebenen lassen sich einzeln ein- und ausblenden.</desc>`,
  );
writeFileSync(gesamtPfad, gesamt);

// ---------- Kontrast (WCAG) ----------
const lum = (hex) => {
  const [r, gr, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * gr + 0.0722 * b;
};
const k = (a, b) => ((Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05)).toFixed(1);
for (const [name, f] of [
  ["Nerven", NE],
  ["Hormone", HO],
])
  console.log(
    `${name}: Linie/Körperfläche ${k(f.linie, "#eef1f7")}  Linie/Füllung ${k(f.linie, f.flaeche)}  Linie/Weiß ${k(f.linie, "#ffffff")}  Füllung/dunkel #1c1c24 ${k(f.flaeche, "#1c1c24")}`,
  );
console.log(
  `Nerven-Linie/Hormon-Linie ${k(NE.linie, HO.linie)}, Füllungen ${k(NE.flaeche, HO.flaeche)}; Hormon-Linie/Verdauungs-Linie ${k(HO.linie, "#a04f00")}, Nerven-Linie/Umriss-Linie ${k(NE.linie, "#3b3b4f")}`,
);
