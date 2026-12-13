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

Die Ids und „Ich kann …“-Sätze stehen in der Karte (nicht umformulieren). Seite = Datei in `src/<kapitel>/<id>.yaml`.
- Kapitel `sinne`: `reiz-reaktion` (Seite `reiz-reaktion`), `auge-und-ohr` (Seiten `auge` und `ohr`).
- Kapitel `nerven-synapse-sucht`: Recap (`tierzelle-pflanzenzelle`, `rauchen`), `nervenzelle`, `synapse`, `sucht`.
- Kapitel `hormone-blutzucker`: Recap (`herz-und-blutkreislauf`), `hormone`, `blutzuckerregulation`, `diabetes`.
- Kapitel `zusammenspiel-stress`: `hormon-und-nervensystem`, `stressreaktion`.
Übungs-Ids stehen in der Tabelle `.vibe/research/struktur-funktion.md` (Teil | Bau | Funktion | Grund | Stelle | Übung).

## Content structure

Jede Seite: `ziel` (was du kannst, mit Frage) → `einstieg` (Versuch, Fall oder Beobachtung) → `erklaerung` (Bild mit
Legende, Text „Bau → Aufgabe, weil …“, Definitionen) → `merke` → `uebung` → `ausblick`. Erst die ganze Erklärung, dann
die Übungen (Nachtrag 7). Höchstens 350 Wörter Lesetext je Seite im Sinne der Prüfung. Figuren der Klasse 7b: Jona,
Selin, Mia, Frau Berg.

## Terminology

Sinnesorgan, Sinneszelle, Reiz, Reaktion, Nerv, Nervenzelle, Axon, Dendrit, Synapse, Botenstoff, Hormon, Zielzelle,
Regelkreis. Fachwörter beim ersten Vorkommen jeder Seite erklären und ins Glossar. Einheiten mit Leerzeichen
(37 °C, 70 mg/dl), Dezimalkomma. Vermeide „Anpassung“ für ein Merkmal (Angepasstheit). Blutzucker nüchtern: „etwa 70 bis
unter 100 mg/dl“. Nervenleitung markhaltig: „über 100 m/s“.

## Exercise patterns

Beschrieben im Plan („Content method“): Teile und Aufgaben (`labelled-figure`, `matching`), Kette und Weg
(`SignalKette`, `ordering`), Versuch mit Messwerten (`number`), Deuten (Kurve, `single-choice`), Modell anwenden,
Bewerten am Fall (`sucht`, `diabetes`, `stressreaktion`), Vergleichen (`table` mit 3 Spalten). Mindestens die Hälfte der
Übungen je Seite verlangt Anwenden, Erklären oder Deuten; keine Übung ist ohne die Seite lösbar. Typische Fehler der
Prüfer: richtige Option die längste oder freundlichste; Wörter der Frage in der richtigen Option; Regel im Aufgabentext;
„immer/nie“ nur in falschen Optionen; absurde Ablenker; richtige Option meist an Platz 1.
Keine Übung fragt nach eigenem Konsum oder eigener Krankheit.

## Figures

Frei lizenzierte Zeichnungen zuerst (Servier CC BY 4.0, Commons, NIH BioArt), Beschriftung deutsch über
`labelled-figure`, nicht im Bild. Eigene Zeichnungen CC BY-SA 4.0, Urheber Oliver Jägle. 3D (BodyParts3D, CC BY 4.0)
als `model` von `labelled-figure` mit Datei `src/models/<name>.glb` und `<name>.yaml`. Körperumriss: Ebenen
`ebene-nerven` (Linie #3d4a5c, Füllung #d5dbe5, Linie mit Knoten) und `ebene-hormone` (Linie #6b5a00, Füllung #f4e88a,
Tropfen). Signalpfeil Nerv gestrichelt #3d4a5c, Hormonpfeil Strich-Punkt #6b5a00. Kein Text im SVG.

## Sources

Je Seite geöffnete Quellen aus `.vibe/research/fakten-kap1-2.md` und `fakten-kap3-4.md`; Wikipedia nie allein.
Ungeprüftes bleibt draußen, bis es belegt ist (Liste dort und im Plan unter Notes). Hilfen: Nummer gegen Kummer 116 111,
rauchfrei 0800 8 31 31 31, Zeiten vor der Veröffentlichung prüfen. Bildnachweise: `.vibe/research/bilderliste.md`.

## Adding a chapter or round

1. Karte lesen, Baustein und Voraussetzungen klären; Recap, wenn die App eine Voraussetzung nicht übt.
2. Ordner `src/<kapitel>/` mit `chapter.yaml`, je Seite eine Datei mit `competencies`.
3. Teil | Bau | Funktion | Grund | Stelle | Übung in `struktur-funktion.md` ergänzen.
4. Übungen nach den Mustern, dann Glossar, Medienübersicht, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

None yet.
