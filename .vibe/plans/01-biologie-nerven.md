---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 1
failedChecks: { app-content-guide: 1, checks-pass: 10 }
---

# Plan: biologie-nerven, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klasse 7-8 (und der Baustein `reiz-reaktion` für 5-6) verstehen, wie der Körper Reize aufnimmt, über Nerven und Hormone weiterleitet und damit Blutzucker und Stress regelt. Sie üben an neuen Fällen, Messwerten und Versuchen, nicht an Auswendiglernen. Explainer der Strang-App `biologie/mensch`, Welle 2 (Stufe 7-8) des Epics lernapps/apps#417, Issue #412.

## Key decisions

- Kein `scope` in der App: keine `open-task` und kein eigenes Material des Menschen; sonst müsste jede Seite einen `scope` tragen.
- Archetyp `explainer`: Seiten erklären, jede mit Übungen; Komponenten für Versuche (Reaktionszeit, blinder Fleck, Tastpunkte) und das wachsende Signalweg-Diagramm. Auftrag und Regeln im Repo (`.epic/`) legen das fest.

## Notes

**Strang und Karte:** `biologie/mensch`, Stufe 7-8 (plus `reiz-reaktion` 5-6). Karte: https://lernapps.net/apps/map/biologie.json. Kapitel und Bausteine (ids): 1 Sinne: reiz-reaktion, auge-und-ohr (zwei Seiten Auge, Ohr); 2 Nervenzelle, Synapse, Sucht: nervenzelle, synapse, sucht; 3 Hormone und Blutzucker: hormone, blutzuckerregulation, diabetes; 4 Stress: hormon-und-nervensystem, stressreaktion. Recaps (Voraussetzungen, nicht geübt): tierzelle-pflanzenzelle (Kap 2), rauchen (Kap 2), herz-und-blutkreislauf (Kap 3).

**Quellen:** `.vibe/research/fakten-kap1-2.md`, `fakten-kap3-4.md` (nur geöffnete Quellen), `bilderliste.md` (Agent läuft).
**Ungeprüft, bleibt draußen bis belegt:** Flächenverhältnis 17:1, Hebel, Verstärkung 22x; Weitsichtigkeit; Zweipunktschwelle Rücken (nur grobe Spanne); Zweitquelle Synapse; Regelkreisbegriffe, A-/B-Zellen, Schlüssel-Schloss (mit Lernhelfer, Studyflix, Schulbuchverlag belegen); Cortisol-Zeitverlauf; gedämpfte Verdauung bei Stress; Amphetamin; Genuss-Gewöhnung-Sucht-Definition. Blutzucker: „etwa 70 bis unter 100 mg/dl nüchtern“ mit Quelle. Nervenleitung: „über 100 m/s“ markhaltig.

**Orchestrator-Vorgaben:** Figuren Klasse 7b (Jona, Selin, Mia, Frau Berg). Sucht und Diabetes sachlich ohne Schuld oder Stigma; Sucht als „Bewerten am Fall“, Hilfen nennen (116 111; rauchfrei 0800 8 31 31 31). Keine Übung fragt nach eigenem Konsum oder eigener Krankheit. Bilderliste vor der Musterseite. Lücken nach Servier/NIH/BodyParts3D und Commons-Versuch gehen an Fable; je Bild steht, was geprüft wurde.

**Didaktik:** Wachsende Reiz-Reaktions-Kette (Signalpfeil gestrichelt), Lupe pro Kapitel; zweiter Weg (Hormone: Post statt Telefon); Thermostat für den Regelkreis; Körperumriss mit Ebene `ebene-nerven` und Hormondrüsen. Versuche: Reaktionszeit, blinder Fleck, Tastpunkte; Messwerte in Übungen erfunden.

**Kompetenzen, wie Lernende dahin kommen und welche Fehlvorstellung das Feedback fängt:**
- reiz-reaktion: Kette an Fangversuch selbst ordnen; Reaktionszeit messen und deuten. Fehlvorstellung: Auge „sieht“ allein; Reflex läuft über das Gehirn.
- auge-und-ohr: Bau→Funktion→Grund; Fall: Sehfehler aus Bild herleiten; Versuch blinder Fleck. Fehlvorstellung: Linse macht das Bild aufrecht; Lärm nur laut = schädlich.
- nervenzelle: Staffellauf-Modell, Fall: was fällt aus, wenn die Hülle fehlt. Fehlvorstellung: Nerv leitet Strom wie ein Kabel.
- synapse: Schlüssel-Schloss-Modell, Vorhersage bei blockiertem Rezeptor. Fehlvorstellung: Strom springt über die Lücke.
- sucht: Fall mit Abwägen (Fakt/Wertung). Fehlvorstellung: Sucht ist Willensschwäche.
- hormone: Telefon/Rundbrief-Vergleich anwenden. Fehlvorstellung: Hormone wirken nur im Gehirn.
- blutzuckerregulation: Kurve deuten, Regelkreis ordnen. Fehlvorstellung: Insulin ist Zucker.
- diabetes: Typen vergleichen, Plan am Fall. Fehlvorstellung: Diabetes kommt nur von Zucker.
- hormon-und-nervensystem: Vergleich nach Weg und Geschwindigkeit an Fällen. Fehlvorstellung: Hormone sind einfach langsamere Nerven.
- stressreaktion: schnelle und langsame Phase an einem Fall trennen. Fehlvorstellung: Stress ist immer schlecht.

**Umfang:** Drin: 10 Bausteine, Stufe 7-8, Deutsch. Raus: Zyklus (#413), Rauchen-Schäden (#411), Verhalten (#416). Datenbereich: Reaktionszeit 0,15-0,25 s; Blutzucker Spanne; Diabetes-Zahlen nur grob mit Jahr. Sprache: nur Deutsch.

**Prüfung der ganzen App (2026-12-13/14), Funde und Änderungen:** Lernende und Fachprüfer lasen alle 13 Seiten, spielten alle Übungen und prüften Anspruch und Struktur-Funktion. Behoben: richtige Optionen waren fast immer die längsten und an Platz 1, jetzt verteilt (Prüfskript `pruefen-uebungen.py`); Mehrfachauswahl nicht mehr immer an Platz 1 und 2; „über 100 m/s“ nur für schnelle Fasern; Widerspruch in der Ohr-Übung; Unterzucker-Schritte vor der Übung; Dreiteilung Genuss/Gewöhnung/Sucht als vereinfachtes Schulmodell gekennzeichnet; Ben/Jona/Lea-Figurenfehler (Sucht ohne Namen der Klasse, Emil bei Typ 1, Lea 13 Jahre); Rückverweis auf der Seite Nervenzelle; Regelkreis „Fühler und Regler“; Glykogen und Immunsystem erklärt; neue Übungen für Typenvergleich und Vorbeugung; mehrere triviale Übungen ersetzt. Offen und ungeprüft: Dunkelmodus der Komponenten nur über Farbwerte gerechnet, nicht angesehen; Echtgerät (Tablet) nicht geprüft; Verstärkung der Gehörknöchelchen nur qualitativ; Dundee-Vorbehalt der Z-Anatomy für die Schnecke.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja, weiter so; Plan-Checkpoint jetzt, Bilderliste vor der Musterseite; Lücken nach Servier/NIH/BodyParts3D und Commons-Versuch an Fable; Klasse 7b ok; Auge und Ohr auf zwei Seiten; ungeprüfte Fakten draußen, Blutzucker als Spanne; Sucht und Diabetes ohne Schuld, keine Übung nach eigenem Konsum oder eigener Krankheit.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Die Antworten stehen im Auftrag `.epic/session-auftrag.md`, `.epic/auftrag.md` und `.epic/regeln.md` (Orchestrator in der Rolle des Menschen).

- Goal: what learners do in the app, what they learn.
- Learners: subject, school year, prior knowledge.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
- Amount: how much content in the first version; what comes later.
- Languages: German only, or German and English. Never English only.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
  fixed by the archetype
- Terms: the creator's words for the main things in the app, used everywhere.
- Finding the app: what teachers and parents would search for.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja. Zwei getrennte Ebenen ebene-nerven (Linie #3d4a5c, Füllung #d5dbe5, Muster Linie mit Knoten) und ebene-hormone (Oliv/Gelb mit Tropfen, #6b5a00). Ohr: Servier 2D plus Fable-3D der Mittel- und Innenohr-Teile, NIH 3D vorher prüfen. Signalpfeil Nerv gestrichelt #3d4a5c, Hormonpfeil Strich-Punkt #6b5a00. Beim Bauen prüfen, ob zwei der 13 Seiten zusammengehören.

### Content method

**Seiten (13 in 4 Kapiteln; Figuren Klasse 7b: Jona, Selin, Mia, Frau Berg):**
- Kap 1 `sinne`: `reiz-reaktion` (Ball fangen, Kette wächst, Versuch Reaktionszeit), `auge` (Bau, Linse, Netzhaut, blinder Fleck, Sehfehler, Schutz; 3D), `ohr` (Schall, Trommelfell, Gehörknöchelchen, Schnecke, Haarzellen, Lärmschutz).
- Kap 2 `nervenzelle-synapse-sucht`: Recap (tierzelle-pflanzenzelle, rauchen), `nervenzelle`, `synapse`, `sucht` (Fall).
- Kap 3 `hormone-blutzucker`: Recap (herz-und-blutkreislauf), `hormone`, `blutzuckerregulation`, `diabetes` (Fall).
- Kap 4 `zusammenspiel-stress`: `hormon-und-nervensystem` (Vergleich, Tabelle höchstens 3 Spalten), `stressreaktion` (Fall, Strategien).
`auge` und `ohr` üben beide `auge-und-ohr`. Voraussetzungen, die die App nicht übt, stehen im Recap des Kapitels.

**Muster (gehen nach `create` in `.agents/skills/app-content/SKILL.md`):**
- Teile und Aufgaben: `labelled-figure` (bei Auge und Gehirn mit `model`), Text „Bau → Aufgabe, weil …“, `matching` Teil und Aufgabe. Tabelle Teil | Bau | Funktion | Grund | Stelle | Übung in `.vibe/research/struktur-funktion.md`, nach jeder Seite geführt.
- Kette und Weg: Komponente `SignalKette` (wachsende Reiz-Reaktions-Kette, Lupe öffnet ein Glied, ab Kap 3 zweiter Weg); `ordering` mit neuem Fall (ordering+ vermerkt).
- Versuch mit Messwerten: Anleitung für Klasse oder Zuhause (ohne Tiere), `number`-Aufgabe mit typischen Fehlwerten, Messwerte erfunden.
- Deuten: Kurve (Blutzucker über den Tag, Daten in `src/data`) mit `single-choice` und Fehlvorstellungen als Ablenkern.
- Modell anwenden: Staffellauf (Nervenzelle), Schlüssel-Schloss (Synapse, Hormon), Thermostat (Blutzucker): je eine Vorhersage und die Grenze des Modells.
- Bewerten am Fall: `sucht`, `diabetes`, `stressreaktion`: Fall und Urteil, geprüft werden die Gründe (Fakt oder Wertung); keine Frage nach eigenem Konsum oder eigener Krankheit.
- Vergleichen: `table` mit 3 Spalten und `matching` Nerv/Hormon an Fällen.

**Wiederkehrende Bilder:** (1) Signalweg-Diagramm, (2) Körperumriss mit `ebene-nerven` (Gehirn, Rückenmark, Nerven) und neuer Ebene `ebene-hormone` (Drüsen). Farben als Vorschlag, im Code auf Kontrast prüfen: Nerven (Orchestrator, Grün ist an ebene-abwehr vergeben) Linie #3d4a5c, Füllung #d5dbe5, Muster Linie mit Knoten; Hormone Linie #6b5a00, Füllung #f4e88a, Muster Tropfen (Ring mit Punkt). Signalpfeil Nerv: gestrichelt, #3d4a5c; Hormonpfeil: Strich-Punkt, #6b5a00; Spitze und Strichstärke wie die Stoffpfeile aus #405.

**Bilder (Stand `bilderliste.md`):** Auge: Commons „Auge (schematisch)“, deutsch, CC BY-SA 3.0 (Gegenprüfung auf Commons offen); Netzhaut: Servier retine_20 (CC BY 4.0); Ohr: Servier Oreille; Nervenzelle: Servier neurone01; Synapse: Servier synapse_04 und Commons (gemeinfrei); Hormondrüsen: Commons Endocrine (CC BY-SA 4.0); Langerhans-Inseln: Servier; Gehirn: Servier cerveau_zones2 und cerveau_06. 3D aus BodyParts3D (CC BY 4.0): Auge (Hornhaut FJ1340, Linse FJ1356, Glaskörper FJ1382, Sehnerv FJ1364/FJ1819), Gehirn (Großhirn, Kleinhirn FJ1781/FJ1830, Hirnstamm, Hypophyse FJ1796). Die Netzhaut fehlt als eigenes Teil: 2D daneben. Ohr: Servier 2D plus Fable-3D nur von Trommelfell, Hammer, Amboss, Steigbügel, ovalem Fenster und Schnecke (je ein `node`), vorher NIH 3D kurz prüfen (Orchestrator). Lücke an Fable nach Prüfung: Regelkreis, Insulin-Glukagon-Schema, Reflexbogen, Drogen an der Synapse, Haarzellen. Gefunden: `ebene-nerven` in den Körperumrissen der anderen Apps ist leer (`<g id="ebene-nerven"/>`); die Bilderliste sagt das Gegenteil. Ich fülle sie hier.

**Nachtrag 9 (Orchestrator):** Z-Anatomy ist erlaubt (CC BY-SA 4.0, Version und Abrufdatum im Nachweis). Ohr zuerst aus Z-Anatomy prüfen (Gehörknöchelchen, Trommelfell, Schnecke), nur sonst Fable.

**Komponenten (kein Block reicht, jede mit Text für Lesende ohne JavaScript, Logikmodul und Test, unter 20 kB gzip):** `SignalKette`, `Koerperumriss` (kopiert aus biologie-kreislauf, Herkunft im Kopf), `Reaktionstest` (Fallstrecke zu Zeit), `BlinderFleck`, `Tastpunkte`, `Blutzuckerkurve` (Mahlzeit, Sport, Insulin und Glukagon), `Regelkreis` (Thermostat).

**Engagement je Seite (Eröffnung | Wechsel | Belohnung | Geschichte):**
- reiz-reaktion: Lineal fangen | Kette ordnen | eigene Messreihe deuten | Mia fängt den Ball.
- auge: blinden Fleck suchen | Bau lesen, 3D drehen | Sehfehler-Fall | Selin braucht eine Brille.
- ohr: Weg des Schalls raten lassen nur mit Messwerten | Bau lesen | Schutzentscheidung | Jona beim Konzert.
- nervenzelle: Staffellauf | Bau | Vorhersage „Hülle fehlt“ | Frau Berg erklärt.
- synapse: Schlüssel und Schloss | Bau | Fehlerfall | Selin fragt „Springt der Strom?“.
- sucht: Fall lesen | Mechanismus | Urteil mit Gründen | erfundene Figur, kein Stigma.
- hormone: Telefon gegen Post | Drüsen | Zielzelle | Brief an alle.
- blutzuckerregulation: Kurve lesen | Regelkreis | Vorhersage | Jonas Sporttag.
- diabetes: Fall | Typ 1 gegen Typ 2 | Plan am Fall | Frau Berg zeigt das Messgerät.
- hormon-und-nervensystem: Fallpaare | Tabelle | Urteil | der Hund.
- stressreaktion: Prüfung (schnell) und Dauerstress (langsam) | beide Wege zusammen | Strategien wählen | die ganze Kette.

**Neue Seite später:** Datei in `src/<kapitel>/`, `competencies` setzen, Zeile in `struktur-funktion.md`.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite reiz-reaktion: SignalKette-Komponente (Kette wächst, Lupe), Reaktionstest, Text mit Bau→Aufgabe→Grund, vier bis fünf Übungen (mind. die Hälfte Anwenden/Deuten), Quelle und Tabelle struktur-funktion
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster. Quelle-offen-Stellen (Gehirn, Rückenmark, Schutz durch Schädel/Wirbelkanal, Reaktionszeit 0,2 s) vor der nächsten Seite belegen (Lernhelfer, Studyflix, DocCheck, Klexikon, deutsche Quelle für Reaktionszeit); Unbelegtes vorsichtiger. Körperumriss mit ebene-nerven früh zeigen (diese oder nächste Seite). Vor der nächsten Seite Fachprüfer nur über die Übungen dieser Seite.
- [x] Körperumriss kopieren (Herkunft im Kopf), Ebenen ebene-nerven und ebene-hormone füllen (Fable-Auftrag, Kontrast prüfen), Farben und Pfeilform an den Orchestrator melden
- [x] Seite auge: labelled-figure mit 3D-Modell aus BodyParts3D (Auge, vier Drehungen prüfen), Netzhaut 2D, blinder Fleck, Sehfehler, Schutz, Übungen
- [x] Seite ohr: Servier-Schema, Schnecke und Gehörknöchelchen (3D oder Fable), Lärmschutz mit Messwerten, Übungen
- [x] Kapitel 2: Recap, Seite nervenzelle (Staffellauf, Bau, Hülle) mit Übungen
- [x] Kapitel 2: Seite synapse (Schlüssel-Schloss, Botenstoffe, Spalt) mit Übungen
- [x] Kapitel 2: Seite sucht (Fall, Belohnungssystem, Hilfen, Bewerten am Fall) mit Übungen
- [x] Kapitel 3: Recap, Seite hormone (Telefon/Post, Drüsen, Zielzelle, Körperumriss) mit Übungen
- [x] Kapitel 3: Seite blutzuckerregulation (Regelkreis-Thermostat, Blutzuckerkurve) mit Übungen
- [x] Kapitel 3: Seite diabetes (Typ 1 und 2, Fall, ohne Schuld) mit Übungen
- [x] Kapitel 4: Seite hormon-und-nervensystem (Vergleichstabelle, zwei Wege im Diagramm) mit Übungen
- [x] Kapitel 4: Seite stressreaktion (beide Wege, Strategien, Hilfen) mit Übungen
- [x] Glossar, Medienübersicht (Nachweise, author, licence), app.yaml, Lizenzdateien (Oliver Jägle, MIT und CC BY-SA 4.0), README
- [x] Beide Prüfer (Lernende und Fachprüfer) über die ganze App mit Nachträgen 4 und 7; Skripte prüfen alle Antworten jeder Übung
<!-- tasks: pages (13 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: Sinne, Nerven und Hormone
subject: biologie
strand: biologie/mensch
grades: [7, 8]
summary: >-
  Du folgst einem Signal vom Auge und Ohr über Nerven und Gehirn bis zum Muskel und lernst die zweite Leitung des
  Körpers kennen: die Hormone. Du misst deine Reaktionszeit, erklärst Blutzucker und Stress und übst an neuen Fällen
  mit sofortiger Rückmeldung.
url: https://lernapps.net/biologie-nerven/
keywords: [Nerven, Synapse, Hormone, Blutzucker, Diabetes, Sucht, Stress, Auge, Ohr, Reflex]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-nerven
commit: PLATZHALTER
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

### Phases reached

Commit; alle Checkpoints bestanden: Recherche, Plan, Musterseite, Veröffentlichen (Antwort des Menschen über den Orchestrator am 2026-12-14). Fachprüfer-Messung der Übungen zuletzt: 41 von 47 Übungen anwenden oder deuten (87 %). Veröffentlichen auf `main` und der Katalog-Pull-Request folgen durch Orchestrator und Mensch.

### Creator turns after the plan

Etwa 6 Rückmeldungen nach der Planbestätigung (aus dem Verlauf geschätzt, nicht einzeln protokolliert): Musterseite (Rückmeldung), Anmerkung zum Ohr-Modell, Auftrag zur Übungsprüfung und Hilfsnummern, Wunsch, die Vorschau-Links der Welle 1 zu sehen, „Weiter“, das Ja zum Veröffentlichen. Ziel höchstens 3 ist nicht erreicht.

### Where I had to guess

- Ohr-Modell (Z-Anatomy, Vorbehalt der Universität Dundee für die Schnecke): beibehalten, Vorbehalt in `src/models/ohr.yaml` genannt.
- Begriffe Sollwert, Fühler, Regler und Schlüssel-Schloss ohne Schulquelle belegt: als Schulmodell benutzt, ungeprüft.
- Sucht als vereinfachtes Schulmodell (Genuss, Gewöhnung, Sucht): im Text gekennzeichnet.
- Dunkelmodus der Komponenten nur nach Farbwerten geprüft, 3D nicht auf echten Schul-Tablets.
- Zahlen in den Übungen (Messwerte, Zeiten) sind erfunden und als Beispiele gedacht.
- Übungsmenge je Seite: mehr als 4 nur wo nötig; Anteil anwenden/deuten vom Fachprüfer, nach den letzten Korrekturen nicht neu gemessen.
