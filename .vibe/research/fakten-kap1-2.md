# Faktenrecherche Kapitel 1 und 2: Sinne, Nerven, Hormone (Klasse 7-8)

Stand: 2026-12-12. Nur Quellen, die ich wirklich abgerufen habe (WebFetch lieferte Inhalt). Wikimedia gab keine 429-Fehler. Suchtreffer, die ich nicht geöffnet habe, stehen NICHT als Quelle. Fakten sind umformuliert, nicht kopiert.
Kennzeichnung: [gesichert] = mind. 2 geöffnete Quellen oder 1 Fachquelle plus Fachkonsens; [1 Quelle] = nur eine geöffnet; [nicht geprüft] = keine geöffnete Quelle.

---

## 1. Reiz-Reaktions-Kette, Reflex, Reaktionszeit

**Gesicherte Fakten**
- Kette in 6 Schritten: Sinneszelle nimmt Reiz auf, Reiz wird in ein elektrisches Signal umgewandelt, sensorische Nerven leiten zum Zentralnervensystem (ZNS = Gehirn + Rückenmark), dort entsteht die Antwort, motorische Nerven leiten den Befehl zum Zielorgan, Muskel reagiert. [Studyflix]
- Reflex: unbewusst, automatisch, schützt vor Gefahr, wird nur im Rückenmark verschaltet; Weg heißt Reflexbogen (Bsp. Kniesehnenreflex). Bewusste Handlung: Verarbeitung im Gehirn (Bsp. Ball fangen). [Studyflix; gleiche Aussage in Suchergebnissen von Klett/DocCheck, dort nicht geöffnet]
- Einfache Reaktionszeit auf einen Lichtreiz bei jungen Erwachsenen ca. 190 ms (Ton ca. 160 ms), allgemein "um 200 ms". Antworten unter ca. 100-200 ms sind oft vorweggenommen (geraten). [Wikipedia EN Reaction time]
- Fallformel: s = ½·g·t², g ≈ 9,81 m/s², Umstellung t = √(2s/g) (ohne Luftwiderstand). [Wikipedia DE Freier Fall]
- Eigene Rechnung (Python, geprüft): t = 0,15 s gibt s = 11,0 cm; 0,20 s gibt 19,6 cm; 0,25 s gibt 30,7 cm. Das passt zur Vorgabe 11-31 cm. Also: Lineal fällt 11 cm = sehr schnell; 20 cm = typisch; 31 cm = eher langsam.
- Versuchsaufbau (Lineal ohne Vorwarnung loslassen, Fangende Hand immer gleich offen, mehrfach messen und mitteln) stammt aus Suchtreffern (Uni Bonn, Uni Paderborn, Spektrum); diese Seiten waren nicht lesbar (PDF 401/403/Binär). Der Aufbau ist Standard, aber [nicht geprüft].

**Quellen (geöffnet)**
- https://studyflix.de/biologie/reiz-reaktions-schema-4913
- https://en.wikipedia.org/wiki/Reaction_time
- https://de.wikipedia.org/wiki/Freier_Fall

**Typische Fehlvorstellungen**
- "Reflexe laufen über das Gehirn, nur schneller." Richtig: Umschaltung im Rückenmark; das Gehirn erfährt es erst danach.
- "Reaktionszeit = Zeit, die der Muskel braucht." Richtig: sie umfasst Sinneszelle, Leitung, Verarbeitung, Leitung, Muskel; die Verarbeitung im Gehirn braucht einen großen Teil.
- "Wer schnell fängt, hat bessere Nerven." Übung, Müdigkeit und Vorhersehbarkeit zählen.
- Sauberer Messfehler: Ein Lineal, das man kommen sieht oder dessen Loslassen man vorhersagt, misst keine echte Reaktion.

**Offene Fragen**
- Exakte Schulbuchwerte "0,15-0,25 s" nicht direkt belegt; Wikipedia nennt ca. 0,19 s. Empfehlung: Spanne "etwa 0,15 bis 0,25 s" als eigene Messspanne kennzeichnen.
- Eine Quelle, die den Lineal-Versuch mit Tabelle wirklich zeigt, sollte noch gelesen werden (z. B. Schulbuch).
- Reflex-Reaktionszeit (z. B. Kniesehnenreflex in ms): nicht geprüft.

---

## 2. Auge, Sehfehler, Hautsinn

**Gesicherte Fakten (Bau und Grund)**
- Hornhaut, Linse und Glaskörper (mit Kammerwasser) bündeln zusammen das Licht wie eine Sammellinse; Iris mit Pupille wirkt wie eine Blende. [Lernhelfer; DE Wikipedia Auge: Hornhaut/Glaskörper gehören zum lichtbrechenden Apparat]
- Netzhaut = lichtempfindliche Innenschicht, wandelt Licht in Nervensignale; Bild liegt dort verkehrt herum, das Gehirn dreht es (Klexikon "verkehrt herum"). Sehnerv leitet zum Gehirn.
- Stäbchen ca. 120 Mio.: wenig Licht, nur hell/dunkel, nachts; Zapfen ca. 6 Mio.: Farbe und scharfes Sehen, brauchen mehr Licht; 3 Zapfentypen (rot, grün, blau). [Lernhelfer, Planet Wissen]
- Gelber Fleck (Makula): ca. 1,5 mm, höchste Zapfendichte, schärfster Sehpunkt. [Planet Wissen] (Fachbegriff Fovea = Grube im gelben Fleck, [DE Wikipedia Blinder Fleck (Auge) erwähnt "Fovea"])
- Blinder Fleck: Stelle, an der der Sehnerv das Auge verlässt; dort keine Lichtrezeptoren; ca. 15° seitlich (zur Schläfe) vom Gesichtsfeldzentrum; das Gehirn ergänzt die Lücke aus der Umgebung und dem anderen Auge ("filling-in"). Selbstversuch: ein Auge zu, mit dem anderen ein Zeichen fixieren; ein zweites Zeichen verschwindet bei etwa dem 3-fachen Abstand zwischen den Zeichen (Richtwert, je nach Person). Entdeckt 1660 von Mariotte. [DE Wikipedia Blinder Fleck (Auge)]
- Akkommodation: Ziliarmuskel verändert die Krümmung der elastischen Linse. Fern: Muskel entspannt, Linse flach. Nah: Muskel angespannt, Linse stärker gewölbt. Anpassung lässt mit dem Alter nach (Lesebrille). [Lernhelfer; DE Wikipedia Auge zum Prinzip]
- Pupillenreflex: unwillkürlich; hell = Pupille eng, dunkel = weit; ring- und strahlenförmige Irismuskeln. [Lernhelfer] Grund: Schutz der Netzhaut vor zu viel Licht, mehr Licht im Dunkeln.
- Kurzsichtigkeit: meist Augapfel zu lang, Licht bündelt sich vor der Netzhaut, Ferne unscharf; Korrektur durch konkave Gläser (am Rand dicker), beginnt meist im Grundschulalter und nimmt bis nach der Pubertät zu. Vorsorge: täglich ca. 2 Stunden draußen, beim Lesen mind. 30 cm Abstand, Pausen. [gesund.bund.de]
- Weitsichtigkeit: Augapfel zu kurz oder zu geringe Brechkraft, Bild hinter der Netzhaut, Nahes unscharf; Korrektur mit Sammellinse (konvex). Nur aus Suchzusammenfassung (LMU, Raabe, Apotheken Umschau): [nicht geprüft], weil keine der Seiten geöffnet. Lernhelfer bestätigt nur: Sehfehler sind mit Brille/Kontaktlinsen/OP korrigierbar.
- Schutz: Lider, Wimpern, Tränen, Augenbrauen (Klexikon); Lidschlussreflex (DE Wikipedia Auge).
- Hautsinn, Zweipunktschwelle (kleinster Abstand, bei dem zwei Berührungen noch als zwei erkannt werden), gemessen mit Weber-Tastzirkel:
  - DocCheck Flexikon: Fingerkuppen 1-3 mm, Rücken 50-100 mm.
  - EN Wikipedia (zitiert Bates' Guide to Physical Examination, 2007, S. 632): Fingerspitzen 2-8 mm, Rücken/Schienbein 30-40 mm; Hinweis: Test gilt als nur begrenzt aussagekräftig.
  - Fazit für die App: Fingerspitze "etwa 2-3 mm" ist durch DocCheck (1-3) und Wikipedia (2-8) als Spanne gedeckt; Rücken "etwa 40 mm" liegt in der Wikipedia-Spanne, DocCheck nennt 50-100. Quellen widersprechen sich: besser "mehrere cm (ca. 30-50 mm und mehr)" und Wert als grob kennzeichnen.
  - Grund: Tastpunkte (Mechanosensoren) sitzen in der Fingerspitze viel dichter als am Rücken; auch im Gehirn ist für Finger mehr Platz (EN Wikipedia). Dichte-Zahlen (Amboss: Hand ca. 20 Punkte/cm², Rücken ca. 1) nur aus Suchzusammenfassung: [nicht geprüft].

**Quellen (geöffnet)**
- https://www.lernhelfer.de/schuelerlexikon/biologie/artikel/auge
- https://klexikon.zum.de/wiki/Auge (enthält weder Hornhaut noch blinden Fleck noch Akkommodation)
- https://de.wikipedia.org/wiki/Auge
- https://de.wikipedia.org/wiki/Blinder_Fleck_(Auge)
- https://www.planet-wissen.de/natur/sinne/sehen/index.html
- https://gesund.bund.de/kurzsichtigkeit
- https://flexikon.doccheck.com/de/Zwei-Punkt-Diskrimination
- https://en.wikipedia.org/wiki/Two-point_discrimination

**Typische Fehlvorstellungen**
- "Das Auge sieht." Richtig: Das Auge nimmt Licht auf; gesehen wird im Gehirn (Sehnerv, Sehzentrum). Der blinde Fleck zeigt: das Gehirn füllt Lücken.
- "Das Bild im Auge steht aufrecht." Es liegt verkehrt herum auf der Netzhaut.
- "Die Linse bewegt sich vor und zurück wie beim Fotoapparat." Beim Menschen ändert sie die Wölbung.
- "Pupille ist ein Objekt/Farbfleck." Sie ist eine Öffnung.
- "Brille heilt das Auge/Augen werden schlechter durch Brille." Brille gleicht aus; Ursache ist die Form des Auges.
- "Im Dunkeln sehe ich Farben." Stäbchen sehen nur grau.
- "Sehnerv = Stelle des schärfsten Sehens": Verwechslung gelber/blinder Fleck.

**Offene Fragen**
- Weitsichtigkeit mit geöffneter Quelle belegen (Augenarztseite, Lehrbuch).
- Gelber Fleck vs. Fovea: Planet Wissen sagt 1,5 mm "Makula"; Größe der Fovea selbst nicht geprüft.
- Genauer Zweipunkt-Wert Rücken: Quellen reichen 30-100 mm; Primärstudie fehlt.
- Zapfen-/Stäbchenzahlen sind runde Lehrbuchwerte (zwei Quellen stimmen überein).

---

## 3. Ohr, Hörschäden, Lautstärke

**Gesicherte Fakten**
- Ohrmuschel fängt Schall auf, Gehörgang leitet zum Trommelfell, das im Rhythmus der Schallwellen schwingt. [Klexikon; MSD Manual]
- Mittelohr (luftgefüllt): Hammer, Amboss, Steigbügel geben die Schwingung weiter und verstärken sie; der Steigbügel sitzt am ovalen Fenster. Ursache der Verstärkung: Hebelsystem plus die viel größere Fläche des Trommelfells gegenüber dem ovalen Fenster (konzentriert Kraft auf kleine Fläche = höherer Druck). [DE Wikipedia Mittelohr; MSD Manual]
  - Gesamtverstärkung ca. 22-fach (Druck): nur aus Suchzusammenfassung (DocCheck, Uni Jena), beide Seiten beim Öffnen nicht lesbar (503 / PDF-Binär): [nicht geprüft]. Flächenverhältnis 17:1 und Hebelfaktor 1,4: [nicht geprüft]. Nicht als Zahl verwenden, bis geprüft.
  - Sinn: Luftschall hat wenig Kraft; die Flüssigkeit im Innenohr setzt mehr Widerstand entgegen; ohne Anpassung ginge der Großteil des Schalls zurück (Suchzusammenfassung Uni Jena: ca. 98 % Reflexion, [nicht geprüft]). Wikipedia Mittelohr: etwa 60 % Schallleistung wird bei 1-3 kHz übertragen.
  - Schutz: Stapediusreflex bei ca. 70-95 dB, Reaktion in ca. 50 ms, beidseitig. [DE Wikipedia Mittelohr]; auch Klexikon: zwei kleine Muskeln dämpfen bei Lärm.
- Eustachische Röhre gleicht Druck zum Rachen aus (Wikipedia Mittelohr).
- Schnecke (Innenohr, flüssigkeitsgefüllt): Bewegung des ovalen Fensters bewegt die Flüssigkeit, Härchen (Zilien) der Haarsinneszellen schwingen, Zellen wandeln in Nervenimpulse um. Hohe Töne nahe dem runden Fenster, tiefe weiter oben (Spitze). Hörnerv leitet zum Gehirn, dort entsteht der Höreindruck. [MSD Manual; Klexikon]
- Gleichgewicht (kurz): im Innenohr, nicht am Hören beteiligt; Sacculus/Utriculus für Geradeausbewegungen, 3 Bogengänge (rechtwinklig, flüssigkeitsgefüllt) für Drehungen; auch Haarzellen. [MSD Manual; Klexikon]
- Hörschäden: Dauerlärm und kurze sehr laute Spitzen schädigen Haarzellen; "zerstörte Haarzellen wachsen nicht nach"; erst gehen hohe Töne (ca. 4000 Hz) verloren, Sprache in Lärm wird schwer verständlich; Tinnitus möglich. [Umweltbundesamt]
- Freizeitlärm: Disco/Livemusik 90-110 dB(A), MP3-Player bis 110 dB(A), Spielzeugpistole am Ohr 160 dB(A) und mehr. [UBA]
- Grenzwerte (Arbeitsschutz, nicht Freizeit): Tages-Beurteilungspegel höchstens 85 dB(A) bezogen auf 8 Stunden; ab 80 dB(A) muss Gehörschutz bereitgestellt werden, ab 85 dB(A) Benutzung sicherstellen. [UBA] Die Verordnung selbst (LärmVibrationsArbSchV, Auslösewerte 80/85 dB(A), Spitzenwerte 135/137 dB(C)) stammt nur aus Suchzusammenfassung: [nicht geprüft].
- Schutz: Gehörschutzstöpsel bei Konzerten/Disco, Kopfhörer moderat, Pausen unter 70 dB(A). [UBA]
- Kinder: bei ca. 13 % von rund 1000 Kindern (8-14 J.) Hörverlust über 20 dB bei mindestens einer Frequenz, 2,4 % über 30 dB. [UBA] (Freizeitlärm als mögliche Ursache, kein Beweis.)

**Quellen (geöffnet)**
- https://klexikon.zum.de/wiki/Ohr
- https://www.msdmanuals.com/de/heim/hals-,-nasen-und-ohrenerkrankungen/die-biologie-von-hals,-nase-und-ohren/ohren
- https://de.wikipedia.org/wiki/Mittelohr
- https://www.umweltbundesamt.de/themen/verkehr-laerm/laermwirkung/gehoerschaeden

**Typische Fehlvorstellungen**
- "Gehörknöchelchen leiten den Schall nur weiter." Sie verstärken (Hebel + Flächenverhältnis) und schützen (Muskeln).
- "Das Ohr hört." Es wandelt Schall in Signale; gehört wird im Gehirn.
- "Wenn es nicht wehtut, ist es nicht zu laut." Haarzellen schädigen schmerzfrei.
- "Das Gehör erholt sich immer nach der Disco." Pfeifen/Taubheit ist schon ein Warnsignal; abgestorbene Haarzellen wachsen nicht nach.
- "Schnecke hört mit dem Gehörgang-Echo" u. ä.: Schall wird in der Schnecke als Welle in Flüssigkeit weitergegeben, nicht als Luft.
- dB(A) ist keine lineare Skala: +10 dB wirkt etwa doppelt so laut, +3 dB bedeutet doppelte Schallenergie (Aussage aus allgemeinem Fachwissen, [nicht geprüft]).

**Offene Fragen**
- Verstärkungsfaktor und 17:1 müssen aus einem Physiologie-Lehrbuch belegt werden (Uni Jena PDF nicht lesbar).
- Offizieller Grenzwert für Freizeit (z. B. Kopfhörer) ist in Deutschland nicht verbindlich; EU-Norm für Player (EN 50332, 85-100 dB) nicht geprüft.
- Vorschläge für die App: Bezeichnung "Arbeitsschutz-Grenzwert" deutlich machen, damit Lernende nicht "darunter = unschädlich" schließen (Dauer zählt).

---

## 4. Nervenzelle

**Gesicherte Fakten (Bau gibt Funktion, Grund)**
- Zellkörper (Soma, enthält Zellkern, 5 bis über 100 µm): fasst Signale zusammen. Dendriten: verzweigte Fortsätze, empfangen Signale; eine Zelle kann mehrere tausend Kontakte haben (Purkinje-Zelle ca. 100.000). Axonhügel: entscheidet, ob ein Aktionspotential entsteht (Schwelle, Alles-oder-nichts). Axon: Leitung zum nächsten Ziel; beim Menschen 1 µm bis ca. 1 m lang. Endknöpfchen: enthalten Vesikel mit Botenstoff. [DE Wikipedia Nervenzelle]
- Myelinscheide: isoliert das Axon; im peripheren Nervensystem von Schwann-Zellen gebildet (wickeln sich bis zu 50-mal), im Gehirn/Rückenmark von Oligodendrozyten. [DocCheck; Wikipedia; Kenhub]
- Ranvier-Schnürringe: ca. 1 µm kurze Lücken, dort Natriumkanäle; Abstand der Schnürringe ca. 0,2-1,5 mm (DocCheck); Aktionspotential entsteht nur dort, "springt" von Ring zu Ring (saltatorische Leitung), spart Energie, schnell auch in dünnen Axonen. [DocCheck; Kenhub (2 Seiten)]
- Geschwindigkeit: markhaltig über 100 m/s, marklos 0,5-2 m/s [Kenhub, Ranvier-Seite]; Wikipedia: markhaltig ca. 10-mal schneller bei gleichem Durchmesser (keine m/s-Zahl). Der Wert "bis ca. 120 m/s" ist durch "über 100 m/s" gedeckt, aber die Zahl 120 selbst nicht direkt gesehen: [nicht geprüft]. Vorschlag: "über 100 m/s (etwa 360 km/h)" (eigene Umrechnung: 100 m/s = 360 km/h).
- Alles-oder-nichts: Das Signal entsteht nur, wenn die Schwelle überschritten ist, dann immer gleich groß; Stärke eines Reizes wird durch die Häufigkeit der Signale codiert (bis ca. 500 Signale/s möglich). [DE Wikipedia Nervenzelle: Alles-oder-nichts und 500/s]; "Häufigkeit codiert Stärke" ist allgemeiner Fachkonsens, [1 Quelle teilweise].
- Nerv = Bündel von Nervenfasern (Axone mit Hülle): Wikipedia Nervenzelle definiert "Axon + Hülle = Nervenfaser"; "Bündel = Nerv" ist Standardwissen, aber hier nicht wörtlich geöffnet: [nicht geprüft].
- Signal ist elektrisch (Klexikon Ohr: "elektrische Signale"; Studyflix: "elektrisches Signal"). Das Aktionspotential entsteht durch Ionenströme durch Kanäle (Natrium rein, Kalium raus), nicht durch Elektronenfluss. Genaue Ionenabläufe sind in den geöffneten Quellen nur angedeutet (Kenhub: Na⁺-Kanäle).
- Erkrankung als Beleg: Wenn die Myelinscheide angegriffen wird (Guillain-Barré-Syndrom), wird die Leitung langsamer oder blockiert (Kenhub). Multiple Sklerose ähnlich im Gehirn (nicht geöffnet).

**Staffellauf-Modell und Grenzen**
- Passt: Das Signal wird an jedem Schnürring neu "aufgefrischt", nicht abgeschwächt; es wird weitergegeben, nicht nur durchgeleitet.
- Passt nicht: (a) In einem Staffellauf wird ein Stab übergeben, hier wird kein Stoff transportiert, die Erregung wandert als Welle über die Membran. (b) Staffel läuft nicht in Sprüngen über isolierte Strecken, hier ist die Isolierung das Entscheidende. (c) Zwischen Zellen (Synapse) wird chemisch weitergegeben (siehe Kap. 5), das Modell erklärt das nicht. (d) Staffelläufer können schneller oder langsamer laufen; ein Aktionspotential hat immer dieselbe Größe.

**Quellen (geöffnet)**
- https://de.wikipedia.org/wiki/Nervenzelle
- https://flexikon.doccheck.com/de/Saltatorische_Erregungsleitung
- https://www.kenhub.com/de/library/physiologie/saltatorische-erregungsleitung
- https://www.kenhub.com/de/library/physiologie/ranvier-schnurring
- Klexikon "Nervenzelle" gibt es nicht (404).

**Typische Fehlvorstellungen**
- "Nerven leiten Strom wie ein Kabel." Falsch: Kabel ca. nahe Lichtgeschwindigkeit, Nerv höchstens ca. 100 m/s; im Axon fließen Ionen durch Kanäle; das Signal erneuert sich.
- "Ein Nerv ist eine Zelle." Eine Nervenzelle hat ein Axon; ein Nerv ist ein Bündel vieler Axone.
- "Stärkere Reize erzeugen größere Signale." Alles-oder-nichts; Stärke = Häufigkeit.
- "Die Hülle ist nur Schutz." Sie macht die Leitung schnell.
- "Nervenzellen sind kurz." Axone können bis ca. 1 m lang sein.

**Offene Fragen**
- Zahl 120 m/s, Aktionspotential-Dauer, genaue Gehirn-Axon-Längen: nicht geprüft.
- Klexikon hat keine eigene Nervenzellen-Seite; Zweitquelle für Kinderniveau: Lernhelfer-Seite war 404; andere Schulbuchquelle nötig.

---

## 5. Synapse

**Gesicherte Fakten**
- Synapse: Kontaktstelle zwischen Nervenzelle und Zielzelle (Nerven-, Muskel-, Drüsenzelle). Erwachsenes Gehirn über 100 Billionen Synapsen. [DE Wikipedia Synapse]
- Chemische Synapse (häufigste): Aktionspotential erreicht das Endknöpfchen, Calcium strömt ein, Vesikel verschmelzen mit der Membran und geben Botenstoffe (Neurotransmitter) in den synaptischen Spalt; Botenstoffe binden an Rezeptoren der nächsten Zelle, öffnen Ionenkanäle und verändern ihr elektrisches Potential. [Wikipedia Synapse; Wikipedia Synaptischer Spalt]
- Spaltbreite ca. 20 nm (20-30 nm). [DE Wikipedia Synaptischer Spalt] Das ist zu breit für einen elektrischen Sprung: Signal wird "chemisch übersetzt".
- Folge: Übertragung nur in eine Richtung (Vesikel nur vor, Rezeptoren nur nach dem Spalt). [Wikipedia Synapse]
- Abbau: Botenstoff wird durch Enzyme gespalten (z. B. Acetylcholin-Esterase) oder in die sendende Zelle zurückgeholt (Wiederaufnahme, z. B. Serotonin) oder von Gliazellen aufgenommen. [Wikipedia Synapse; Wikipedia Synaptischer Spalt]
- Erregend (macht Feuern wahrscheinlicher) / hemmend (unwahrscheinlicher); die Zelle summiert alle Eingänge, feuert bei Überschreiten der Schwelle. [Wikipedia Synapse]
- Chemische Übertragung ist langsamer, aber anpassbar (Hemmung, Lernen = Veränderungen der Synapsen). Es gibt auch elektrische Synapsen (Gap Junctions, sehr schnell, z. B. Netzhaut, Herzmuskel). [Wikipedia Synapse/Synaptischer Spalt]
- Schlüssel-Schloss: Bild für Passung Botenstoff-Rezeptor; in geöffneten Quellen nur sinngemäß ("bindet an Rezeptoren"). [Bild ist Lehrkonsens]

**Quellen (geöffnet)**
- https://de.wikipedia.org/wiki/Synapse
- https://de.wikipedia.org/wiki/Synaptischer_Spalt
- Zweitquelle auf Kinder- bzw. Schulniveau: Lernhelfer-Synapse 404, Spektrum-Lexikon 403: nicht erreichbar. (Kap. 6 Quelle drugcom zeigt dasselbe Prinzip aus anderer Richtung.)

**Typische Fehlvorstellungen**
- "Der Strom springt über die Lücke." Nein: Botenstoffe gehen über den Spalt, an der Gegenseite entsteht ein neues Signal.
- "Die Synapse ist eine Lücke/ein Fehler." Sie ist Verschaltungs- und Lernstelle.
- "Mehr Transmitter = immer erregend." Hemmende Transmitter gibt es (z. B. GABA).
- "Signal kann auch rückwärts laufen."
- "Transmitter bleiben im Spalt." Sie werden abgebaut oder zurückgeholt.
- "Ein Neuron = ein Signal an eine Zelle." Ein Neuron hat oft tausende Kontakte.

**Offene Fragen**
- Zweite Quelle für Schulniveau fehlt.
- Zeit für Übertragung (ca. 0,5-1 ms) nicht geprüft.

---

## 6. Sucht (setzt Rauchen/Kreislauf-Baustein voraus)

**Gesicherte Fakten**
- Sucht (Klexikon, einfache Sprache): starkes Dauerverlangen; Körper gewöhnt sich an den Stoff und reagiert, wenn er fehlt; Abhängigkeit kann stärker sein als der Verstand; Betroffene wollen aufhören und schaffen es nicht; Auch Verhaltenssüchte (Spiele, Handy, Glücksspiel, Einkaufen). Hilfe: Beratungsstellen, Sorgentelefon 116 111. [Klexikon Sucht]
- Genuss/Gewöhnung/Sucht als Dreiteilung: Begriffe Toleranz und Entzug sind in geöffneten Quellen nur teilweise belegt: Toleranz: Nikotin: mehr Rezeptoren, mehr Nikotin für gleiche Wirkung [drugcom Nikotin]. Entzug: Cannabis/Kokain/Alkohol beschrieben (Details unten). Eine Definition "Genuss = ohne Zwang, ohne Folgen" ist Konsens, aber keine geöffnete Quelle formuliert die Dreiteilung. Übergang Gewöhnung-Abhängigkeit "fließend" nur aus Suchtreffer (nicht geöffnet).
- Belohnungssystem (mesolimbisch): wird durch Essen, Alkohol usw. aktiviert, setzt Dopamin frei, gibt gutes Gefühl und Antrieb [gesundheit.gv.at]. Dopamin = Lernsignal: Gehirn merkt sich, was belohnt hat; Suchtgedächtnis ist schwer zu löschen; auslösende Reize können Rückfälle auslösen. Sucht ist "nicht mehr nur eine Frage des Willens"; Rückfälle sind noch nach Jahren möglich; Gehirn kann sich bei Abstinenz erholen. [Pharmazeutische Zeitung 2008, Fachbeitrag]
- Jugendliche: Gehirn noch in Entwicklung, Dopamin-System noch nicht ausgereift, deshalb besonders anfällig [Pharmazeutische Zeitung; Aussage aus Tagungsbericht, nur eine Quelle]. Cannabis: früher Einstieg kann Leistungsfähigkeit beeinträchtigen, Psychose-Risiko steigt [drugcom Cannabis].
- Nikotin (Rezeptor): erreicht das Gehirn in wenigen Sekunden, bindet an nikotinerge (Acetylcholin-)Rezeptoren, löst Freisetzung weiterer Botenstoffe aus (Dopamin, Adrenalin, Serotonin); wiederholter Konsum führt zu mehr Rezeptoren, Toleranz. [drugcom Nikotin] (Nikotin ahmt Botenstoff nach; "Schlüssel passt ins Schloss".)
- Alkohol (Hemmung): verstärkt die hemmende Wirkung des Botenstoffs GABA (beruhigend, angstlösend) und setzt Dopamin frei; Entzug bei Abhängigkeit kann lebensgefährlich sein (Delirium tremens). [drugcom Alkohol, Stand 2011]
- Cannabis/THC: wirkt an körpereigenen Cannabinoid-Rezeptoren (CB1 im Gehirn); psychische, schwächere körperliche Abhängigkeit; Entzugserscheinungen möglich; Hirnleistung bessert sich nach dem Aufhören meist rasch. [drugcom Cannabis] (Botenstoff-Details dort nicht genannt.)
- Kokain: blockiert die Transporter, die Botenstoffe (Dopamin, Noradrenalin, Serotonin) in die Zelle zurückholen (Wiederaufnahmehemmer); Botenstoffe sammeln sich im Spalt; stark abhängig machend; Entzug: Erschöpfung, Verstimmung, Antriebslosigkeit, starkes Verlangen. [drugcom Kokain]
- Amphetamin/Speed: drugcom-Seite 404 (andere URL nötig). Wirkung (Freisetzung/Wiederaufnahmehemmung von Dopamin): [nicht geprüft].
- Verhaltenssucht: "Online-/Mediensucht" (Internetnutzungsstörung); Computerspielstörung von der WHO anerkannt; Merkmale: Kontrollverlust, immer mehr Zeit, Verheimlichen, Rückzug, trotz Folgen weitermachen; Signale (Benachrichtigungen) wirken aufs Belohnungssystem; 2024 riskantes Computerspielen ca. 9 von 100, riskante Social-Media-Nutzung 21 von 100 Kinder und Jugendliche. Ob echte Sucht, ist umstritten, Mehrheit der Fachleute: Verhaltenssucht. Glücksspiel: eigene Quelle nicht geöffnet. [gesund.bund.de]
- Hilfe beim Aufhören (Rauchen): Verlangensattacken und Entzugserscheinungen haben eigene Tippseiten; Rauchmuster erkennen, Rückfall ist kein Ende, Telefonberatung, Chat, Ausstiegsprogramm, Verhaltenstherapie, Nikotinersatz. Dauer des Entzugs: nicht genannt. [rauchfrei-info.de]
- Hilfsangebote, Namen und Nummern geprüft:
  - Nummer gegen Kummer, Kinder- und Jugendtelefon: 116 111, kostenlos, anonym, Mo-Sa 14-20 Uhr (samstags beraten Jugendliche); Online-Beratung, Chat Mo-Sa 14-20 Uhr, Antwort per Mail innerhalb von 2 Tagen. Elterntelefon 0800 111 0550. [nummergegenkummer.de]
  - rauchfrei-info.de: Angebot des Bundesinstituts für Öffentliche Gesundheit (BIÖG); Telefonberatung kostenfrei 0800 8 31 31 31, Mo-Do 10-22 Uhr, Fr-So 10-18 Uhr (Stand der Seite; Heiligabend und Weihnachten keine Beratung). [rauchfrei-info.de]
  - drugcom.de: Informationsangebot des BIÖG (früher BZgA, laut Impressum); Chat- und E-Mail-Beratung, Beratung vor Ort, Quit the Shit (quit-the-shit.net), Beratung kostenfrei und vertraulich. KEINE eigene Telefonnummer im geöffneten Text; BIÖG-Zentrale (Köln) 0221 8992 0 nicht als Beratungsnummer verwenden. [drugcom Startseite und Impressum]
  - ins-netz-gehen.de (BIÖG): Infos und Online-Beratung für Jugendliche zur Mediennutzung [nur auf gesund.bund.de genannt, Seite selbst nicht geöffnet].
  - Notruf 112 / Ärztlicher Bereitschaftsdienst 116117 [gesund.bund.de]. Klexikon nennt zusätzlich Österreich 147 (Rat auf Draht) und Schweiz/Liechtenstein 147.

**Quellen (geöffnet)**
- https://klexikon.zum.de/wiki/Sucht
- https://www.drugcom.de/drogenlexikon/buchstabe-n/nikotin/
- https://www.drugcom.de/drogenlexikon/buchstabe-a/alkohol/
- https://www.drugcom.de/drogenlexikon/buchstabe-c/cannabis/
- https://www.drugcom.de/drogenlexikon/buchstabe-k/kokain/
- https://www.drugcom.de und https://www.drugcom.de/impressum/
- https://www.rauchfrei-info.de und https://www.rauchfrei-info.de/unterstuetzung/telefonberatung/ und https://www.rauchfrei-info.de/unterstuetzung/
- https://www.nummergegenkummer.de
- https://gesund.bund.de/online-sucht
- https://www.gesundheit.gv.at/lexikon/M/lexikon-mesolimbisches-belohnungssystem.html
- https://www.pharmazeutische-zeitung.de/ausgabe-192008/das-suechtige-gehirn/ (Fachzeitschrift der Apotheker, 2008, Bericht über Tagungsvorträge; für Jugend-Aussagen vorsichtig nutzen)
- DKFZ-Nikotin-PDF: nicht lesbar (Binärdaten), nicht verwendet.

**Typische Fehlvorstellungen**
- "Sucht ist Willensschwäche." Nein: Dopamin-Lernsystem und Suchtgedächtnis; "nicht mehr nur eine Frage des Willens."
- "Nur Drogen machen süchtig." Auch Verhalten (Glücksspiel, Spiele, Medien).
- "Ich kann jederzeit aufhören." Gewöhnung (Toleranz) und Entzug machen es schwer.
- "Nikotin/Cannabis sind harmlos, weil legal/natürlich." Jugendliche Gehirne sind empfindlicher (drugcom Cannabis, PZ).
- "Dopamin = Glückshormon." Besser: Lernsignal, "will mehr" statt nur "ist schön" (PZ).
- "Süchtige sind selbst schuld / kriminell." Hilfe statt Schuld.
- "Wer Hilfe holt, hat versagt." Beratung ist kostenfrei und vertraulich.

**Offene Fragen**
- Nicht geprüft: Amphetamin/Speed-Mechanismus, Glücksspiel (Quelle), Unterscheidung Genuss/Gewöhnung/Sucht in einer offiziellen Quelle (BIÖG/Suchtmedizin), WHO-Kriterien (ICD-11), Dauer des Nikotinentzugs.
- Jugendschutz-Regel Alkohol: drugcom-Seite ist Stand 2011 und weicht ab (Jugendschutzgesetz: Bier/Wein ab 16, mit Eltern ab 14; Spirituosen ab 18): [nicht geprüft], ohne Gesetzestext nicht in die App.
- Sensibler Umgang mit Familienerfahrungen (Kinder alkoholkranker Eltern: Hilfe, nicht Schuld). Hinweis: Hilfsnummern Zeiten ändern sich; vor Veröffentlichung nochmals prüfen.
- Kein Dokument mit Angabe zu "Hilft Aufhören": nur rauchfrei.info-Überblick geöffnet, konkrete Tipps stehen auf Unterseiten (nicht geöffnet).

---

## Zusammenfassung "nicht geprüft" (Pflichtliste)
Flächenverhältnis 17:1, Hebel 1,4, Gesamtverstärkung 22x; Zweipunktschwelle Rücken eindeutig; Weitsichtigkeit; Nerv als Axonbündel (wörtlich); 120 m/s (nur "über 100 m/s" gesehen); Lineal-Versuch aus Schul-PDF (nicht lesbar); Verordnungstext Lärm (80/85 dB(A) nur über UBA); Amphetamin; Glücksspiel; Alkohol-Jugendschutz; Genuss/Gewöhnung/Sucht-Definition; Stärken-Codierung durch Häufigkeit (nur teilweise).

---

## Nachtrag 2026-12-13: Belege für die Musterseite reiz-reaktion

Geöffnet (nur diese):
- Klexikon Gehirn https://klexikon.zum.de/wiki/Gehirn: Gehirn „gut geschützt im Schädel“; Nervenzellen „über feine Ausläufer mit anderen Nervenzellen verbunden“, „riesiges Netz“, ca. 100 Milliarden; „verarbeitet sie und sendet Befehle“. (Belegt: Schutz durch Schädel, Verschaltung, Verarbeitung.)
- Studyflix https://studyflix.de/biologie/reiz-reaktions-schema-4913: Gehirn verarbeitet und sendet ein Signal; „Reflexe … nur im Rückenmark umgeschaltet“; Zentrales Nervensystem = Rückenmark, Gehirn. (Belegt: Reflex im Rückenmark. „Gehirn erfährt es erst danach“ steht nicht wörtlich da.)
- Wikipedia Reaktionszeit (Begriffsklärung): nur „mindestens einige Zehntelsekunden“ (Schreckzeit). Seite formuliert deshalb: „Sie beträgt meist einige Zehntelsekunden.“
Nicht erreichbar (404/503): Klexikon Nervensystem, Klexikon Rückenmark, Lernhelfer Nervensystem, Lernhelfer Reflex, DocCheck Rückenmark. Weiter ungeprüft: Rückenmark im Kanal der Wirbelsäule (Schulwissen aus Klasse 5-6, Klexikon Skelett), „Nerven von Haut und Muskeln liegen im Rückenmark dicht beieinander“.

## Nachtrag 2026-12-14: Belege Gehirn, Rückenmark, Hilfsnummern

- Gehirn (geöffnet): Lernhelfer Gehirn https://www.lernhelfer.de/schuelerlexikon/biologie/artikel/gehirn („weiche und druckempfindliche Gehirn wird durch die Schädelknochen … geschützt“, „Sitz des Lernens, des Denkens“); Klexikon Gehirn (Netz aus Nervenzellen, „verarbeitet sie und sendet Befehle“, im Schädel geschützt).
- Rückenmark (geöffnet): Klexikon Wirbelsäule https://klexikon.zum.de/wiki/Wirbels%C3%A4ule („Dort drin verläuft ein dicker Nervenstrang vom Hirn bis zum Ende der Wirbelsäule“, schützt die Nerven); Wikipedia Rückenmark („liegt innerhalb der Wirbelsäule im Wirbelkanal“, „enthält Reflexbögen, die unabhängig vom Gehirn funktionieren“); Studyflix („Reflexe … nur im Rückenmark umgeschaltet“). Nicht mehr verwendet: „Nerven von Haut und Muskeln liegen dicht beieinander“.
- Hilfsnummern am 2026-12-14 beim Anbieter geprüft: Nummer gegen Kummer 116 111 (Mo-Sa 14-20 Uhr, kostenlos, anonym), Elterntelefon 0800 111 0550; rauchfrei-info.de 0800 8 31 31 31 (Mo-Do 10-22, Fr-So 10-18 Uhr, 24.-26.12. keine Beratung); Telefonseelsorge 116 123 (Tag und Nacht, kostenlos, anonym); 116117 (24 Stunden, 7 Tage).
