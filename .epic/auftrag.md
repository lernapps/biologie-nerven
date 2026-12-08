# Auftrag: lernapps/apps#412

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Sinne, Nerven und Hormone

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, wie der Körper Reize aufnimmt, Informationen über Nerven und Hormone weiterleitet und verarbeitet, wie er damit Blutzucker und Stress regelt und wie Drogen und Krankheiten diese Steuerung stören.

| | |
|---|---|
| Explainer | Strang-App `biologie/mensch` (Strang „Der Mensch als Lebewesen“) |
| Stufen | 7-8 |
| Kapitel · Bausteine | 4 · 10 |

## Didaktik
Eine **Reiz-Reaktions-Kette** als Signalweg-Diagramm, das wächst: Reiz → Sinnesorgan → Nerv → Gehirn → Nerv → Muskel. Mit jedem Kapitel öffnet eine Lupe ein Glied der Kette (Auge und Ohr, Nervenzelle, Synapse). Ab den Hormonen gibt es einen zweiten Weg im Diagramm: Nerven sind wie ein Telefon (schnell, gezielt), Hormone wie ein Rundbrief mit der Post (langsam, an alle mit Briefkasten). Regelkreise (Blutzucker) werden als Thermostat gezeigt.

## Abgrenzung
Hier geht es um Informationsaufnahme, -leitung und Regelung. Nicht hier: der Zyklus als hormonelle Regelung (#413; er braucht die Hormone von hier), Rauchen als Schaden an Lunge und Kreislauf (#411), angeborenes und erlerntes Verhalten der Tiere (#416).

## Kapitel

### 1 · Sinne: vom Reiz zur Reaktion (7-8)
Ich kann die Reiz-Reaktions-Kette beschreiben und erklären, wie Auge und Ohr Reize aufnehmen.

*Führt das Signalweg-Diagramm ein: Ein Ball fliegt, ich fange ihn; die Kette wird Glied für Glied aufgebaut. Dann öffnet die Lupe die Sinnesorgane: Auge (Linse, Netzhaut, Versuche zum blinden Fleck) und Ohr (Schall, Trommelfell, Gehörknöchelchen).*

Bausteine: [Reiz-Reaktions-Kette](https://lernapps.net/apps/map/biologie/c/reiz-reaktion/) · [Auge und Ohr](https://lernapps.net/apps/map/biologie/c/auge-und-ohr/)

Ausnahme: `reiz-reaktion` (5-6) ist der Rahmen des ganzen Explainers, aber allein in seiner Gruppe; ein 5-6-Kapitel mit einem Baustein wäre zu klein. Die Seite zur Reiz-Reaktions-Kette ist schon in 5-6 nutzbar.

### 2 · Nervenzelle, Synapse und Sucht (7-8)
Ich kann Bau und Funktion von Nervenzelle und Synapse beschreiben und erklären, wie Drogen an der Synapse wirken und Sucht entsteht.

*Erweitert die Kette: Die Lupe öffnet den Nerv, eine Nervenzelle leitet ein Signal (Staffellauf); an der Synapse wird es mit Botenstoffen über einen Spalt gebracht (Schlüssel und Schloss an der Empfängerzelle). Sucht wechselt zu einem Fall: Was ein Suchtmittel an der Synapse ändert, und was einem Menschen hilft, aufzuhören.*

Bausteine: [Nervenzelle](https://lernapps.net/apps/map/biologie/c/nervenzelle/) · [Synapse](https://lernapps.net/apps/map/biologie/c/synapse/) · [Sucht](https://lernapps.net/apps/map/biologie/c/sucht/)

### 3 · Hormone und Blutzucker (7-8)
Ich kann erklären, wie Hormone über das Blut wirken, wie Insulin und Glukagon den Blutzucker regeln und was bei Diabetes anders ist.

*Erweitert das Diagramm um den zweiten Weg (Post statt Telefon). Der Blutzucker wird als Regelkreis mit Thermostat gezeigt; eine Kurve über einen Tag mit Mahlzeiten und Sport zeigt Insulin und Glukagon. Diabetes als Fall: Eine Figur misst ihren Zucker und plant ihr Essen.*

Bausteine: [Hormone](https://lernapps.net/apps/map/biologie/c/hormone/) · [Regulation des Blutzuckers](https://lernapps.net/apps/map/biologie/c/blutzuckerregulation/) · [Diabetes](https://lernapps.net/apps/map/biologie/c/diabetes/)

### 4 · Nerven und Hormone im Zusammenspiel: Stress (7-8)
Ich kann Nerven- und Hormonsystem vergleichen und am Beispiel Stress erklären, wie beide zusammenwirken.

*Greift beide Wege des Diagramms auf und schaltet sie zusammen: Eine Prüfung oder ein Hund auf dem Weg löst eine schnelle Nervenreaktion und eine langsamere Hormonreaktion aus (Adrenalin, Cortisol). Ein Vergleich in Tabellenform; am Ende Strategien gegen Dauerstress.*

Bausteine: [Hormonsystem und Nervensystem](https://lernapps.net/apps/map/biologie/c/hormon-und-nervensystem/) · [Stressreaktion](https://lernapps.net/apps/map/biologie/c/stressreaktion/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/mensch`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 10 Bausteine.
- `lernapps check` meldet keine Fehler.
