---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Sinne, Nerven und Hormone“ (Epic lernapps/apps#417, Issue #412), `strand: biologie/mensch`, Stufe 7-8
(der Baustein `reiz-reaktion` ist 5-6). Nur Deutsch, „du“. Die Regeln des Epics stehen in `.epic/regeln.md` und gehen
diesem Leitfaden vor; der Auftrag steht in `.epic/auftrag.md`.

## Curriculum

KMK-Bildungsstandards Biologie für den Mittleren Schulabschluss (Beschluss 2004, i. d. F. vom 13.06.2024), Klasse 7-8.
Kein Landes-Lehrplan; die Lernlandkarte `https://lernapps.net/apps/map/biologie.json` gibt Ziele und Reihenfolge.
Die Karte wird nicht geändert; Funde gehen an den Orchestrator.

## Competencies

Ids und „Ich kann …“-Sätze stehen in der Karte (`https://lernapps.net/apps/map/biologie.json`), nicht umformulieren. Seite = Datei `src/<kapitel>/<seite>.yaml`, in `chapter.yaml` gelistet.
- `sinne`: `reiz-reaktion` (Seite `reiz-reaktion`), `auge-und-ohr` (zwei Seiten `auge` und `ohr`).
- `nerven-synapse-sucht`: Recap `das-brauchst-du` (tierzelle-pflanzenzelle, rauchen), `nervenzelle`, `synapse`, `sucht`.
- `hormone-blutzucker`: Recap `das-brauchst-du` (herz-und-blutkreislauf), `hormone`, `blutzuckerregulation`, `diabetes`.
- `zusammenspiel-stress`: `hormon-und-nervensystem`, `stressreaktion`.
Übungs-Ids und die Zuordnung Teil, Bau, Funktion, Grund, Stelle, Übung stehen je Seite in `.vibe/research/struktur-funktion.md`.

## Content structure

Jede Seite: `ziel` (Figur der Klasse 7b mit Frage, „Nach dieser Seite kannst du …“) → `einstieg` (Versuch, Fall oder Bild, wo es passt) → `erklaerung` (Bild mit Legende oder Komponente, Text „Bau → Aufgabe, weil …“, `definition`-Blöcke) → `merke` (Kasten) → `uebung`. Erst die ganze Erklärung, dann die Übungen. Höchstens 350 Wörter Lesetext und 350 Wörter in Aufgaben und Rückmeldungen je Seite (`explainer-text-load`). Figuren: Jona, Selin, Mia, Frau Berg (Klasse 7b); Tom (Mias Onkel), Lea (Selins Cousine, 13); Fälle zu Sucht nennen keine Kinder der Klasse beim Namen. Texte mit „: “ in Anführungszeichen setzen (`.vibe/research/werkzeug/yaml-doppelpunkt.py` tut das).

## Terminology

Sinnesorgan, Sinneszelle, Reiz, Reaktion, Nerv, Nervenzelle, Axon, Dendrit, Synapse, Botenstoff, Hormon, Zielzelle,
Regelkreis. Fachwörter beim ersten Vorkommen jeder Seite erklären und ins Glossar. Einheiten mit Leerzeichen
(37 °C, 70 mg/dl), Dezimalkomma. Vermeide „Anpassung“ für ein Merkmal (Angepasstheit). Blutzucker nüchtern: „etwa 70 bis
unter 100 mg/dl“. Nervenleitung markhaltig: „über 100 m/s“.

## Exercise patterns

- Teile benennen: `matching` mit `labelled-figure` als `material`, `legend: false`, `pairsFrom: material` (auge, ohr, nervenzelle, synapse, hormone).
- Kette ordnen: `ordering` mit neuem Fall (ohr, hormone, blutzucker, diabetes, stress).
- Fälle deuten und Vorhersagen: `single-choice` mit Fehlvorstellungen als Ablenkern, jede Option mit `info`.
- Rechnen mit Einheit: `number` mit `mistakes` (reiz-reaktion Tim, nervenzelle Signal, hormon-und-nervensystem Nervenweg, diabetes KE und BE).
- Bewerten am Fall: `multiple-choice` mit Fakten als Gründen, keine Frage nach eigenem Konsum oder eigener Krankheit (sucht, diabetes, stress).
- Regeln zur Prüfung: die richtigen Optionen stehen an wechselnden Plätzen, nie durchgehend die längste; `python3 -I .vibe/research/werkzeug/pruefen-uebungen.py` zeigt Verstöße.

## Figures

- Komponenten in `src/components/` (je `.vue`, `.ts`, `.test.ts`, mit `nojs`-Text): `SignalKette` (wachsende Kette, optional zweiter Weg, Lupe), `Reaktionstest`, `BlinderFleck`, `Blutzuckerkurve`, `Regelkreis`, `Koerperumriss` (Ebenen skelett, muskeln, verdauung, atmung, kreislauf, nerven, hormone; Herkunft biologie-kreislauf, eigene Zeichnung CC BY-SA 4.0 Oliver Jägle).
- Farben: Nerven #3d4a5c (dunkel #b4c0d4), Hormone #6b5a00 (dunkel #e6d56e); Signalpfeil Nerv gestrichelt, Hormonpfeil Strich-Punkt.
- Fremde Bilder (Servier Medical Art CC BY 4.0: Nervenzelle, Synapse, Ohr) mit `source`, `author`, `licence`. 3D als `model:` von `labelled-figure`: `src/models/auge.glb` (BodyParts3D) und `src/models/ohr.glb` (Z-Anatomy), je mit Nachweis `<name>.yaml`; Poster ist ein Rendering der ersten Ansicht, Marker mit `node`. Bau der Modelle: `.vibe/research/werkzeug/auge3d*.mjs`, `ohr3d*`.
- Kein Text im SVG; Beschriftung über Legende.

## Sources

Je Seite geöffnete Quellen in `.vibe/research/fakten-kap1-2.md` und `fakten-kap3-4.md` (mit der Liste des Ungeprüften), `src/app.yaml` unter `sources`. Wikipedia nie allein. Ungeprüftes bleibt draußen: Verstärkungszahlen des Mittelohrs, Weitsichtigkeit, Schlüssel-Schloss als wörtliche Schulbuchquelle, Regelkreis-Begriffe (Sollwert, Fühler, Regler als Schulwissen), die Dreiteilung Genuss/Gewöhnung/Sucht (als vereinfachtes Schulmodell gekennzeichnet). Hilfen: Nummer gegen Kummer 116 111 (Mo-Sa 14-20 Uhr), rauchfrei-info.de 0800 8 31 31 31, Telefonseelsorge 116 123; Zeiten vor jeder Veröffentlichung prüfen. Bildnachweise: `.vibe/research/bilderliste.md`.

## Adding a chapter or round

1. Karte lesen, Baustein und Voraussetzungen klären; Recap, wenn die App eine Voraussetzung nicht übt.
2. Ordner `src/<kapitel>/` mit `chapter.yaml`, je Seite eine Datei mit `competencies`.
3. Teil | Bau | Funktion | Grund | Stelle | Übung in `struktur-funktion.md` ergänzen.
4. 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (nur Übungen, die ohne die Seite verständlich sind). Übungen nach den Mustern, dann Glossar, Medienübersicht, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

None yet.
