"""Ersetzt die Übungen aller Seiten (Nachtrag 10: Fachprüfer-Bericht). Aufruf im App-Ordner:
python3 -I .vibe/research/werkzeug/uebungen-neu.py"""
import re, yaml

def load_uebung(path):
    txt = open(path, encoding="utf-8").read()
    i = txt.index("  - type: section\n    id: uebung")
    head = txt[:i]
    sec = yaml.safe_load(txt[i:])
    return head, {b["id"]: b for b in sec[0]["blocks"]}

def sc(id, text, opts, expl, mat=None):
    """opts: Liste (text, correct, info)"""
    b = {"type": "single-choice", "id": id, "text": text,
         "options": [{"text": t, "correct": c, "info": i} for t, c, i in opts], "explanation": expl}
    return b

def mc(id, text, opts, expl):
    b = sc(id, text, opts, expl); b["type"] = "multiple-choice"; return b

def match(id, text, pairs, expl, distractors=None):
    b = {"type": "matching", "id": id, "text": text, "pairs": [{"left": l, "right": r} for l, r in pairs]}
    if distractors: b["distractors"] = distractors
    b["explanation"] = expl; return b

def num(id, text, answer, tol, unit, mistakes, expl):
    return {"type": "number", "id": id, "text": text, "answer": answer, "tolerance": tol, "unit": unit,
            "mistakes": [{"answer": a, "message": m} for a, m in mistakes], "explanation": expl}

def write(path, head, blocks):
    sec = [{"type": "section", "id": "uebung", "title": "Übung", "blocks": blocks}]
    out = yaml.safe_dump(sec, allow_unicode=True, width=10000, sort_keys=False, default_flow_style=False)
    out = "\n".join(("  " + l if l else l) for l in out.split("\n"))
    open(path, "w", encoding="utf-8").write(head + out.rstrip() + "\n")

P = {}

# ---------- sinne/reiz-reaktion
h, k = load_uebung("src/sinne/reiz-reaktion.yaml")
lt = k["lineal-tim"]
for m in lt["mistakes"]:
    if m["answer"] == 0.2: m["message"] = "0,2 s passt zu 20 cm in der Tabelle. Tims typischer Wert liegt bei 15 cm."
P["src/sinne/reiz-reaktion.yaml"] = (h, [
 sc("zeiten-vergleich",
    "Jona misst zwei Zeiten. A: Seine Hand zuckt von einer heißen Platte zurück, nach etwa 0,05 Sekunden. B: Er drückt einen Knopf, sobald eine Lampe leuchtet, nach etwa 0,25 Sekunden. Welche Erklärung passt?",
    [("Bei A leiten die Nerven schneller als bei B, weil der Schmerz sie besonders antreibt.", False, "Die Nerven leiten in beiden Fällen gleich schnell. Der Weg ist bei A kürzer."),
     ("Bei A schaltet schon das Rückenmark um, bei B läuft das Signal bis ins Gehirn.", True, "Der Reflex nimmt den kurzen Weg über das Rückenmark."),
     ("Bei A braucht der Körper keinen Nerv, weil der Reflex ganz allein von selbst abläuft.", False, "Auch ein Reflex läuft über Nerven bis zum Muskel."),
     ("Bei B bremst das Auge das Signal erst einmal, weil Licht langsamer ist als Schmerz.", False, "Das Auge nimmt das Licht auf, die Zeit hängt vom Weg im Körper ab.")],
    "Je kürzer der Weg, desto schneller die Reaktion. Beim Reflex wird im Rückenmark umgeschaltet."),
 lt, k["nerv-durchtrennt"], k["ausfall-glied"]])

# ---------- auge
h, k = load_uebung("src/sinne/auge.yaml")
P["src/sinne/auge.yaml"] = (h, [
 k["auge-teile"],
 sc("kurzsichtig-deuten",
    "Selin trägt eine Brille, weil ihr Augapfel etwas zu lang ist. Sie sagt: „Meine Brille macht mein Auge kürzer, darum sehe ich scharf.“ Was stimmt?",
    [("Die Brille drückt den Augapfel sanft zusammen, bis er wieder die richtige Länge hat.", False, "Eine Brille verändert den Augapfel nicht."),
     ("Die Brille lenkt das Licht so, dass das Bild auf der Netzhaut liegt.", True, "Die Gläser gleichen aus, dass das Licht im zu langen Auge zu früh gebündelt wird."),
     ("Die Brille macht die Netzhaut empfindlicher für Licht, darum sieht Selin schärfer.", False, "Die Netzhaut wird nicht verändert. Es ändert sich, wo das Bild entsteht."),
     ("Die Brille lässt mehr Licht in das Auge fallen, darum wird das Bild schärfer.", False, "Mehr Licht macht ein Bild heller, aber nicht scharf.")],
    "Die Brille ändert den Weg des Lichts, nicht das Auge."),
 sc("daemmerung",
    "Bei Jonas Cousin sind die Stäbchen der Netzhaut ausgefallen, die Zapfen sind gesund. Was fällt ihm auf?",
    [("Tagsüber sieht er Farben und scharf, in der Dämmerung kaum etwas.", True, "Zapfen brauchen viel Licht, und in der Dämmerung arbeiten vor allem die Stäbchen."),
     ("Tagsüber sieht er bloß hell und dunkel, in der Dämmerung sieht er normal.", False, "Das wäre bei einem Ausfall der Zapfen so."),
     ("In der Dämmerung sieht er Farben besser als andere, weil dann bloß Zapfen übrig sind.", False, "Zapfen brauchen viel Licht und arbeiten in der Dämmerung kaum."),
     ("Er sieht schlecht, weil seine Pupille sich in der Dämmerung nicht weitet.", False, "Die Pupille ist gesund. Es fehlen die Zellen, die wenig Licht aufnehmen.")],
    "Zapfen sind für Farben und scharfes Sehen bei viel Licht da, Stäbchen für wenig Licht."),
 sc("pupille-fall",
    "Bei Mia bleibt die Pupille immer weit, auch in der prallen Sonne. Was ist die wahrscheinliche Folge?",
    [("Sie sieht in der Sonne besonders gut, weil mehr Licht auf die Netzhaut ankommt.", False, "Zu viel Licht blendet und kann die Netzhaut belasten."),
     ("Sie sieht im Dunkeln schlechter, weil dann weniger Licht in ihr Auge hineinfällt.", False, "Eine weite Pupille lässt mehr Licht herein, nicht weniger."),
     ("Ihre Linse wird dicker, damit das Bild auch bei dem hellen Licht schärfer wird.", False, "Die Linse ändert ihre Wölbung für Nähe und Ferne, nicht für die Helligkeit."),
     ("Sie wird stark geblendet, weil die Pupille die Lichtmenge nicht begrenzt.", True, "Die Pupille regelt, wie viel Licht auf die Netzhaut fällt.")],
    "Die Pupille begrenzt im Hellen die Lichtmenge. Fällt das aus, wird man geblendet."),
 sc("blinder-fleck-deuten",
    "Mia schließt ein Auge und schaut auf ein Kreuz. Ein Punkt daneben verschwindet. Mit beiden Augen offen sieht sie ihn immer. Wie erklärst du das?",
    [("Mit zwei Augen ist das Bild doppelt so hell, darum fällt der Punkt dann auf.", False, "Der Punkt ist nicht zu dunkel, er liegt auf einer Stelle ohne Sinneszellen."),
     ("Das Gehirn blendet den Punkt aus, sobald beide Augen offen sind und sehen.", False, "Es ist umgekehrt. Mit zwei Augen sieht das Gehirn die Stelle."),
     ("Der Punkt liegt bei einem Auge auf dem blinden Fleck, beim anderen nicht.", True, "Die Augen sehen die Stelle von verschiedenen Orten, und eines gleicht das andere aus."),
     ("Mit zwei offenen Augen ersetzt der Sehnerv die fehlenden Sinneszellen am Rand.", False, "Der Sehnerv leitet nur weiter, er nimmt kein Licht auf.")],
    "Der blinde Fleck liegt dort, wo der Sehnerv das Auge verlässt. Das andere Auge sieht die Stelle mit."),
])

# ---------- ohr
h, k = load_uebung("src/sinne/ohr.yaml")
P["src/sinne/ohr.yaml"] = (h, [
 k["ohr-teile"], k["schallweg"],
 sc("kette-unterbrochen",
    "Bei einem Unfall sind die drei Gehörknöchelchen von Jonas Ohr beschädigt. Trommelfell, Schnecke und Hörnerv sind heil. Was erwartest du?",
    [("Er hört normal, weil das Trommelfell ja noch schwingt.", False, "Ohne die Gehörknöchelchen kommt viel weniger Schwingung in der Schnecke an."),
     ("Er hört deutlich leiser, weil weniger Schwingung die Schnecke erreicht.", True, "Die Gehörknöchelchen verbinden das Trommelfell mit der Schnecke und verstärken die Schwingung."),
     ("Er hört lauter, weil das Trommelfell dann frei schwingen kann.", False, "Die Gehörknöchelchen verstärken den Schall, sie dämpfen ihn nicht."),
     ("Er hört die Töne erst später, weil das Signal länger zum Hörnerv braucht.", False, "Es geht nicht um Zeit, sondern darum, wie viel Schwingung ankommt.")],
    "Ohne die Kette der Gehörknöchelchen kommt viel weniger Schwingung in der Schnecke an."),
 sc("piepen-konzert",
    "Jona geht jede Woche auf laute Partys. Nach jedem Mal piept es, am nächsten Tag ist es weg. Nach zehn Jahren hört er schlechter als Gleichaltrige. Wie erklärst du das?",
    [("Seine Ohren haben sich an den Lärm gewöhnt und nehmen ihn darum nicht mehr wahr.", False, "Gewöhnung schützt die Haarzellen nicht. Sie gehen trotzdem kaputt."),
     ("Die Haarsinneszellen wachsen nach, aber mit den Jahren zunehmend langsamer.", False, "Zerstörte Haarsinneszellen wachsen nicht nach."),
     ("Immer wieder wurden Haarsinneszellen geschädigt, und zerstörte wachsen nicht nach.", True, "Das Piepen war ein Warnsignal, und weg heißt nicht heil."),
     ("Das Piepen war jedes Mal die Heilung, allein das Alter macht das Hören schlechter.", False, "Das Piepen ist keine Heilung, sondern ein Warnsignal.")],
    "Lärmschäden an den Haarsinneszellen bleiben und summieren sich, auch wenn das Piepen vergeht."),
 mc("schutz",
    "Jona sagt: „Mit Gehörschutz höre ich auch alles, also bringt er nichts.“ Welche Aussagen sprechen dagegen?",
    [("Gehörschutz macht die Musik so laut, dass man den Schutz nicht mehr bemerkt.", False, "Das Gegenteil trifft zu: Er macht es am Ohr leiser."),
     ("Gehörschutz senkt die Lautstärke am Ohr. Die Musik ist noch zu hören, aber leiser.", True, "So werden die Haarsinneszellen weniger belastet."),
     ("Zerstörte Haarsinneszellen wachsen nicht nach, darum zählt Vorbeugen.", True, "Deshalb ist Schutz vorher wichtig."),
     ("Wer nach dem Konzert alles hört, hat keinen Schaden bekommen.", False, "Schäden an Haarzellen merkt man nicht sofort.")],
    "Gehörschutz senkt die Lautstärke. Weil Haarsinneszellen nicht nachwachsen, schützt man sie vorher."),
])

# ---------- nervenzelle
h, k = load_uebung("src/nerven-synapse-sucht/nervenzelle.yaml")
sf = k["signal-fuss"]
for m in sf["mistakes"]:
    if m["answer"] == 0.01: m["message"] = "0,01 ist richtig in Sekunden. Gefragt ist die Zeit in Millisekunden."
P["src/nerven-synapse-sucht/nervenzelle.yaml"] = (h, [
 match("stoerung-teil", "Ein Teil der Nervenzelle ist gestört. Ordne jede Beobachtung dem gestörten Teil zu.",
       [("Die Zelle bekommt keine Signale mehr von ihren Nachbarzellen.", "Dendriten"),
        ("Das Signal läuft durch das Axon, aber viel langsamer als sonst.", "Myelinscheide"),
        ("Das Signal kommt am Ende des Axons an, aber die nächste Zelle erfährt nichts davon.", "Endknöpfchen")],
       "Die Dendriten empfangen, die Myelinscheide macht die Leitung schnell und die Endknöpfchen geben das Signal weiter.",
       ["Zellkern"]),
 sf,
 num("huelle-zerstoert",
     "Bei einer Krankheit ist die Myelinscheide eines 0,6 m langen Axons beschädigt. Das Signal braucht jetzt 60 ms statt 6 ms. Wie schnell läuft es jetzt? Antworte in m/s.",
     10, 0.5, "m/s",
     [(100, "100 m/s war die Geschwindigkeit vorher: 0,6 m in 6 ms. Gefragt ist die Geschwindigkeit nach der Schädigung."),
      (0.01, "Rechne die Zeit in Sekunden: 60 ms sind 0,06 s. Geschwindigkeit ist Länge geteilt durch Zeit.")],
     "Geschwindigkeit gleich Länge durch Zeit, also 0,6 m durch 0,06 s gleich 10 m/s. Vorher waren es 100 m/s. Ohne Hülle ist die Leitung zehnmal langsamer."),
 sc("zelle-vergleich",
    "Mia sagt: „Im Axon wandert wie beim Stab in der Staffel ein Stoff von der Zelle bis zum Fuß.“ Was stimmt?",
    [("Das stimmt, denn ein Stoff wird vom Zellkörper bis zu den Endknöpfchen getragen.", False, "Nur das Signal wandert, es wird nichts weitertransportiert."),
     ("Das stimmt, aber bloß bei Axonen, die von einer Myelinscheide umgeben sind.", False, "Auch dort wandert nur das Signal."),
     ("Es wandert das Signal weiter, kein Stoff dient dabei als Träger des Signals.", True, "Darum passt die Staffel beim Weitergeben, aber nicht beim Stab."),
     ("Das stimmt nicht, denn im Axon wandert gar nichts, nicht einmal ein Signal.", False, "Das Signal wandert vom Zellkörper bis zu den Endknöpfchen.")],
    "Die Staffel zeigt das Weitergeben. Es wird aber kein Stab mitgetragen."),
])

# ---------- synapse
h, k = load_uebung("src/nerven-synapse-sucht/synapse.yaml")
P["src/nerven-synapse-sucht/synapse.yaml"] = (h, [
 match("aufgabe-teil", "Ordne jede Aufgabe dem Teil der Synapse zu.",
       [("Hier warten Botenstoffe in kleinen Blasen auf das Signal.", "Bläschen"),
        ("Hier docken Botenstoffe an und lösen ein neues Signal aus.", "Rezeptoren"),
        ("Durch diesen schmalen Raum zwischen den Zellen wandern die Botenstoffe.", "Spalt")],
       "Die Bläschen geben Botenstoffe ab, die durch den Spalt wandern und an Rezeptoren der Empfängerzelle andocken.",
       ["Zellkern"]),
 k["rezeptoren-blockiert"], k["abbau-gehemmt"],
 sc("richtung",
    "Ein Forscher stellt sich eine Synapse vor, bei der Bläschen und Rezeptoren auf beiden Seiten des Spalts liegen. Was wäre die Folge?",
    [("Das Signal wäre schneller, weil die Botenstoffe kürzere Wege haben.", False, "Es geht nicht um den Weg, sondern um die Richtung."),
     ("Nichts würde sich ändern, denn die Richtung legt der Spalt fest.", False, "Ein Spalt hat keine Richtung. Sie liegt in der Anordnung von Bläschen und Rezeptoren."),
     ("Das Signal könnte in beide Richtungen weitergegeben werden.", True, "Erst weil Bläschen nur auf einer und Rezeptoren nur auf der anderen Seite liegen, geht es in eine Richtung."),
     ("Es entstünde gar kein Signal, weil sich die Botenstoffe gegenseitig aufheben.", False, "Botenstoffe heben sich nicht auf.")],
    "Der Bau der Synapse legt die Richtung fest."),
])

# ---------- sucht
h, k = load_uebung("src/nerven-synapse-sucht/sucht.yaml")
P["src/nerven-synapse-sucht/sucht.yaml"] = (h, [
 match("stufen-zuordnen", "Ordne jeden Fall der Stufe zu, die am besten passt.",
       [("Ein Jugendlicher schaut jeden Tag länger Videos, damit es sich gleich gut anfühlt. Ohne Gerät ist er nicht gereizt.", "Gewöhnung"),
        ("Ein Kind liest abends gern Comics und hört auf, wenn die Eltern rufen.", "Genuss"),
        ("Eine Jugendliche chattet nachts weiter, obwohl sie aufhören will, und ist ohne Handy unruhig.", "Sucht")],
       "Für die Stufen zählt, ob man kontrollieren kann, was man tut, und wie der Körper reagiert, wenn es fehlt.",
       ["keine dieser Stufen"]),
 sc("anna-rezeptoren",
    "Anna raucht seit einem Jahr. Früher reichte eine Zigarette für das gute Gefühl, jetzt braucht sie drei. Was ist in ihrem Gehirn passiert?",
    [("Ihr Gehirn gibt kein Dopamin mehr ab, darum fehlt ihr das gute Gefühl völlig.", False, "Dopamin wird abgegeben. Es wirkt aber schwächer."),
     ("Sie hat mehr Rezeptoren gebildet, darum wirkt dieselbe Menge schwächer.", True, "Wer oft raucht, bildet mehr Rezeptoren und braucht mehr Nikotin."),
     ("Das Nikotin in den Zigaretten ist im Lauf des Jahres schwächer geworden.", False, "Die Wirkung hat sich im Gehirn verändert, nicht in der Zigarette."),
     ("Ihre Endknöpfchen sind gewachsen und geben deshalb jetzt mehr Nikotin ab.", False, "Nikotin wird nicht von Nervenzellen abgegeben.")],
    "Das Gehirn passt sich an. Mehr Rezeptoren heißt: Es braucht mehr für dieselbe Wirkung."),
 match("wirkstelle", "Drei Stoffe wirken an einer Synapse. Was geschieht jeweils mit dem Signal der Empfängerzelle?",
       [("Der Stoff beschleunigt, dass Botenstoffe aus dem Spalt zurückgeholt werden.", "Das Signal endet früher."),
        ("Wie bei Kokain wird das Zurückholen der Botenstoffe aus dem Spalt verhindert.", "Das Signal bleibt länger an."),
        ("Wie bei Nikotin besetzt der Stoff Rezeptoren und ahmt einen Botenstoff nach.", "Das Signal wird ausgelöst.")],
       "Je länger Botenstoffe im Spalt bleiben, desto länger bleibt das Signal an. Ein Stoff, der Rezeptoren besetzt, kann es auch selbst auslösen.",
       ["Das Signal läuft rückwärts."]),
 mc("urteil",
    "Mias Onkel Tom raucht seit zwanzig Jahren. Welche Aussagen über ihn sind Fakten und keine Wertungen?",
    [("Nach einer Woche ohne Zigarette ist Tom unruhig und gereizt.", True, "Das ist ein Entzug, und er lässt sich beobachten."),
     ("Tom ist selbst schuld an seiner Sucht.", False, "Das ist eine Wertung. Eine Sucht entsteht schrittweise."),
     ("Tom ist einfach zu schwach zum Aufhören.", False, "Das ist eine Wertung. Das Belohnungssystem hat sich verändert."),
     ("Beratung am Telefon kann Tom beim Aufhören unterstützen.", True, "Hilfe wie rauchfrei-info.de gibt es kostenlos.")],
    "Fakten kann man beobachten und prüfen. „Selbst schuld“ ist eine Wertung."),
])

# ---------- hormone
h, k = load_uebung("src/hormone-blutzucker/hormone.yaml")
tr2 = k["telefon-rundbrief"]
tr2["text"] = tr2["text"].replace("C setzt nach drei Wochen ein und hält Monate an","C setzt nach drei Stunden ein und hält Tage an")
P["src/hormone-blutzucker/hormone.yaml"] = (h, [
 match("druese-zuordnen", "Ordne jedes Hormon der Drüse zu, die es bildet.",
       [("Insulin senkt den Blutzucker.", "Bauchspeicheldrüse"),
        ("Adrenalin lässt bei Angst das Herz schneller schlagen.", "Nebenniere"),
        ("Thyroxin steuert den Stoff- und Energiewechsel.", "Schilddrüse")],
       "Die Bauchspeicheldrüse bildet Insulin, die Nebenniere Adrenalin und die Schilddrüse Thyroxin.",
       ["Hypophyse"]),
 k["zielzelle-deuten"], tr2,
 sc("herz-rezeptoren",
    "Ein Medikament besetzt die Rezeptoren der Herzzellen für Adrenalin. Bei einem Schreck gibt die Nebenniere Adrenalin ab. Was geschieht?",
    [("Adrenalin ist im Blut, kann aber nicht andocken, darum bleibt das Herz ruhig.", True, "Ohne freien Rezeptor kann die Zelle das Hormon nicht „lesen“."),
     ("Die Nebenniere gibt kein Adrenalin mehr ab, weil das Medikament sie dort hemmt.", False, "Das Medikament wirkt an den Rezeptoren, nicht an der Drüse."),
     ("Das Herz schlägt noch schneller, weil sich das Adrenalin im Blut zunehmend anstaut.", False, "Eine Wirkung entsteht nur durch Andocken am Rezeptor."),
     ("Das Adrenalin läuft in einem Nerv zum Herzen und erreicht es dadurch trotzdem.", False, "Hormone laufen mit dem Blut, nicht in Nerven.")],
    "Ein Hormon wirkt nur, wenn es an einen freien passenden Rezeptor andockt."),
])

# ---------- blutzuckerregulation
h, k = load_uebung("src/hormone-blutzucker/blutzuckerregulation.yaml")
P["src/hormone-blutzucker/blutzuckerregulation.yaml"] = (h, [
 match("situation-hormon", "Welches Hormon wird in dieser Lage vor allem abgegeben? Ordne zu.",
       [("Mia trinkt ein großes Glas Saft, und ihr Blutzucker steigt über den Sollwert.", "Insulin"),
        ("Jona rennt nüchtern eine halbe Stunde, und sein Blutzucker sinkt.", "Glukagon")],
       "Steigt der Blutzucker, gibt die Bauchspeicheldrüse Insulin ab. Sinkt er, gibt sie Glukagon ab.",
       ["Thyroxin"]),
 sc("sport-vorhersage",
    "Jona rennt nüchtern eine halbe Stunde. Ein Medikament verhindert, dass seine Inselzellen Glukagon abgeben. Was erwartest du?",
    [("Sein Blutzucker steigt, weil kein Glukagon den Zucker im Blut mehr abbauen kann.", False, "Glukagon hebt den Blutzucker und baut ihn nicht ab."),
     ("Nichts Besonderes, weil das Insulin den Blutzucker ganz allein konstant hält.", False, "Insulin kann den Blutzucker nur senken, nicht heben."),
     ("Sein Blutzucker bleibt gleich, weil die Muskeln beim Sport keinen Zucker aus dem Blut brauchen.", False, "Beim Sport verbrauchen die Muskeln Zucker."),
     ("Sein Blutzucker sinkt stärker, weil die Leber weniger Zucker abgibt.", True, "Glukagon lässt die Leber Glykogen abbauen und Zucker abgeben.")],
    "Ohne Glukagon fehlt der Ausgleich, wenn der Blutzucker sinkt."),
 sc("glukagon-fehler",
    "Lukas sagt: „Nach dem Essen gibt die Bauchspeicheldrüse Glukagon ab, damit der Zucker aus dem Blut verschwindet.“ Was ist falsch?",
    [("Nach dem Essen gibt sie Insulin ab. Glukagon hebt den Blutzucker.", True, "Insulin lässt Zellen Zucker aufnehmen und senkt den Wert."),
     ("Nichts, denn nach dem Essen sind beide Hormone gleich wichtig für den Wert.", False, "Nach dem Essen steigt der Blutzucker, und dagegen wirkt Insulin."),
     ("Es ist nicht die Bauchspeicheldrüse, sondern die Leber, die das Glukagon bildet.", False, "Glukagon wird von den Inselzellen gebildet."),
     ("Der Zucker verschwindet nicht, er bleibt im Blut, bis man am Abend schläft.", False, "Der Wert sinkt wieder, weil Zellen und Speicher den Zucker aufnehmen.")],
    "Nach dem Essen steigt der Blutzucker, und Insulin senkt ihn wieder."),
 sc("thermostat-grenze",
    "Lukas meint: „Der Körper braucht nur Insulin, ein Thermostat hat ja auch nur eine Heizung.“ Was spricht dagegen?",
    [("Der Körper hat keinen festen Sollwert, ein Thermostat dagegen schon.", False, "Auch der Körper hat einen Sollwert, etwa 90 mg/dl."),
     ("Beide Hormone müssten gleichzeitig wirken, sonst läuft der Regelkreis nicht.", False, "Sie wirken als Gegenspieler und meist nacheinander."),
     ("Ohne Glukagon könnte der Blutzucker nach Hunger nicht wieder steigen.", True, "Insulin senkt, Glukagon hebt. Ein Thermostat kann nur heizen."),
     ("Ein Thermostat misst die Temperatur, der Körper misst seinen Blutzucker nicht.", False, "Die Inselzellen messen den Blutzucker.")],
    "Die Gegenspieler sind der Unterschied: Der Körper kann den Blutzucker in beide Richtungen verändern."),
])

# ---------- diabetes
h, k = load_uebung("src/hormone-blutzucker/diabetes.yaml")
iv = k["insulin-vergessen"]
iv["options"][2]["text"] = "Sein Blutzucker steigt und bleibt hoch, weil ohne Insulin kaum Zucker in die Zellen kommt."
P["src/hormone-blutzucker/diabetes.yaml"] = (h, [
 iv, k["ke-rechnen"],
 match("typen-vergleich", "Ordne jeden Befund dem richtigen Fall zu.",
       [("Es gibt kein Insulin im Blut, die Zellen nehmen kaum Zucker auf.", "Typ 1"),
        ("Insulin ist da, der Zucker bleibt trotzdem im Blut.", "Typ 2"),
        ("Nach dem Essen steigt der Zucker und sinkt dann wieder auf etwa 90 mg/dl.", "kein Diabetes")],
       "Bei Typ 1 fehlt das Insulin, bei Typ 2 wirkt es zu schwach, und ohne Diabetes regelt der Körper den Wert.",
       ["Unterzucker"]),
 sc("vorbeugen",
    "In Hannas und Noahs Familien gibt es Typ 2. Hanna bewegt sich täglich und isst ausgewogen. Noah sitzt viel, isst fett- und zuckerreich und hat Übergewicht. Wer hat vermutlich das geringere Risiko, und warum?",
    [("Beide gleich, weil das Risiko allein in der Familie liegt und sich nicht ändern lässt.", False, "Die Familie erhöht das Risiko, aber Bewegung und Ernährung zählen auch."),
     ("Noah, weil seine Bauchspeicheldrüse durch viel Insulin zunehmend besser trainiert wird.", False, "Übergewicht und Bewegungsmangel erhöhen das Risiko."),
     ("Hanna, weil sie durch ihre tägliche Bewegung sicher nicht an Typ 2 erkranken wird, anders als Noah.", False, "Sicher schützen kann man sich nicht."),
     ("Hanna, weil Bewegung und gutes Essen das Risiko senken, auch bei erblichem Risiko.", True, "Das verzögert den Beginn oft um Jahre.")],
    "Man kann sich nicht sicher schützen, aber Bewegung und gutes Essen senken das Risiko."),
 sc("unterzucker",
    "Lea zittert und schwitzt, ist aber ansprechbar. Ihr Gerät zeigt 62 mg/dl. Jona gibt ihr ein Stück Schokolade. Was ist daran nicht gut, und was wäre besser?",
    [("Nichts, denn Schokolade hat viel Zucker und wirkt darum am schnellsten.", False, "Fett bremst die Aufnahme des Zuckers."),
     ("Lea darf jetzt nichts essen und muss ruhig warten, bis der Notarzt eintrifft.", False, "Den Notruf 112 braucht, wer bewusstlos ist. Lea ist ansprechbar."),
     ("Das Fett bremst die Aufnahme. Traubenzucker oder Saft wirken schneller.", True, "Zuerst muss der Blutzucker schnell steigen."),
     ("Schokolade lässt den Blutzucker zu hoch steigen, darum wäre ein Brot besser.", False, "Ein Brot wirkt langsam. Zuerst braucht Lea schnell wirkenden Zucker.")],
    "Erst schnell wirkender Zucker, nach etwa 15 Minuten neu messen, dann eine kleine Mahlzeit."),
])

# ---------- hormon-und-nervensystem
h, k = load_uebung("src/zusammenspiel-stress/hormon-und-nervensystem.yaml")
sit = k["situationen"]; sit["distractors"] = ["die Muskeln allein"]
nw = k["nervenweg"]
nw["text"] = "Ein Axon ist 0,3 m lang. Ein Signal läuft in einer markhaltigen Faser mit 100 m/s und in einer marklosen mit 1 m/s. Wie viele Millisekunden länger braucht das Signal in der marklosen Faser?"
tr = k["situationen"]
P["src/zusammenspiel-stress/hormon-und-nervensystem.yaml"] = (h, [
 sit,
 sc("nerven-langsam",
    "Ein Forscher spritzt ein Hormon in eine Armvene. Nach etwa einer Minute reagieren Zellen im ganzen Körper, die den passenden Rezeptor haben. Was schließt er daraus?",
    [("Das Hormon läuft in den Nerven vom Arm aus zu allen anderen Organen im Körper.", False, "Hormone laufen mit dem Blut, nicht in Nerven."),
     ("Das Hormon wirkt bloß am Arm, weil es genau dort in die Vene gespritzt wurde.", False, "Das Blut verteilt es im ganzen Körper."),
     ("Hormone wirken schneller als Nerven, weil sie schon nach einer Minute wirken.", False, "Nerven wirken in Sekundenbruchteilen. Eine Minute ist langsam."),
     ("Das Blut verteilt das Hormon, es wirkt dort, wo Zellen den Rezeptor haben.", True, "Der Weg über das Blut macht Hormone langsamer als Nerven, aber breit wirksam.")],
    "Nerven und Hormone unterscheiden sich im Weg, nicht nur im Tempo."),
 nw,
 sc("zusammen",
    "Bei einem Versuch wird die Verbindung zwischen Hypothalamus und Hypophyse unterbrochen. Was fällt aus?",
    [("Das Blut kann dann keine Hormone mehr zu den Organen des Körpers transportieren.", False, "Das Blut transportiert weiter. Es fehlt das Signal an die Hypophyse."),
     ("Das Gehirn kann die Hypophyse nicht mehr anregen, darum fehlen deren Signale.", True, "So löst ein Signal aus dem Gehirn sonst eine Hormonwirkung aus."),
     ("Nichts, denn sämtliche Hormone werden unabhängig vom Gehirn gebildet und ins Blut abgegeben.", False, "Das Gehirn steuert über Hypothalamus und Hypophyse weitere Drüsen."),
     ("Die Nerven zu den Armen und Beinen fallen aus, und es ist keine Bewegung mehr möglich.", False, "Das sind andere Nerven. Gestört ist die Verbindung zur Hypophyse.")],
    "Das Gehirn verbindet beide Systeme: Nerven regen Drüsen an, und die Drüsen geben Hormone ab."),
])

# ---------- stressreaktion
h, k = load_uebung("src/zusammenspiel-stress/stressreaktion.yaml")
P["src/zusammenspiel-stress/stressreaktion.yaml"] = (h, [
 sc("beobachtung-weg",
    "Vor einer Prüfung klopft Mias Herz drei Minuten lang stark und beruhigt sich dann. Nach einem Streit zu Hause fühlt sie sich stundenlang „unter Strom“. Was passt zu den zwei Zeiten?",
    [("Beides ist Adrenalin, bloß in verschiedener Menge und für verschieden lange.", False, "Der längere Weg läuft über Hypothalamus, Hypophyse und Nebennierenrinde."),
     ("Kurz wirkt das Cortisol, lange wirkt dagegen das Adrenalin aus der Nebenniere.", False, "Es ist umgekehrt. Adrenalin wirkt schnell und kurz."),
     ("Kurz wirkt vor allem Adrenalin, lange wirkt die Kette mit dem Cortisol.", True, "Cortisol stellt länger Energie bereit."),
     ("Das Herzklopfen kommt vom Körper, das „unter Strom“ hat keine körperliche Ursache.", False, "Auch das Dauergefühl hat Ursachen im Körper, etwa Hormone.")],
    "Der schnelle Weg gibt Adrenalin ab, der langsamere über Hypothalamus, Hypophyse und Nebennierenrinde stellt mit Cortisol länger Energie bereit."),
 sc("hormonkette",
    "Ein Wirkstoff verhindert, dass die Hypophyse ACTH freisetzt. Der Stress hält an. Was folgt?",
    [("Die Nebenniere gibt trotzdem noch gleich viel Cortisol ab wie vor dem Wirkstoff.", False, "Ohne ACTH bekommt die Nebennierenrinde kein Signal."),
     ("Die Nebennierenrinde bekommt kein Signal mehr, also fehlt das Cortisol.", True, "Jede Stufe regt die nächste an."),
     ("Der Hypothalamus bildet dann selbst mehr ACTH, um das auszugleichen.", False, "ACTH kommt aus der Hypophyse."),
     ("Das Herz schlägt langsamer, weil dann auch das Adrenalin ausbleibt.", False, "Adrenalin gehört zum schnellen Weg und ist nicht betroffen.")],
    "Fällt eine Stufe der Kette aus, kommt das Signal bei den späteren Stufen nicht an."),
 sc("urteil-stress",
    "Jona hat vor einem Vortrag fünf Minuten Stress und danach Ruhe. Mia hat seit Wochen jede Nacht Sorgen und kaum Erholung. Was stimmt?",
    [("Bei beiden ist Stress schädlich, weil der Körper dabei bloß Energie verbraucht.", False, "Kurzer Stress kann nützlich sein."),
     ("Bei Jona ist die Reaktion nützlich, bei Mia droht Dauerstress zu schaden.", True, "Ohne Erholung leiden Schlaf, Konzentration und Abwehr."),
     ("Bei beiden ist Stress nützlich, weil der Körper dabei viel Energie bereitstellt.", False, "Dauerstress ohne Erholung schadet."),
     ("Nur bei Mia ist er nützlich, weil sie sich schon an den Stress gewöhnt hat.", False, "Gewöhnung schützt nicht vor den Folgen.")],
    "Stress ist in kurzen Phasen nützlich. Dauerstress ohne Erholung schadet."),
 mc("strategien",
    "Selin lernt nachts länger und erzählt niemandem von ihren Sorgen. Welche Gründe sprechen dagegen, dass das den Stress senkt?",
    [("Wer müde ist, hat automatisch weniger Stress.", False, "Wenig Schlaf verstärkt den Stress."),
     ("Wenig Schlaf verstärkt den Stress.", True, "Schlaf und Erholung bauen Stress ab."),
     ("Mit einer Vertrauensperson zu sprechen, entlastet.", True, "Hilfe zu holen ist kein Versagen."),
     ("Pausen und Bewegung verstärken den Stress, darum sollte sie darauf verzichten.", False, "Bewegung und Pausen bauen Stress ab.")],
    "Pausen, Bewegung, Schlaf und Gespräche helfen. Bei Sorgen hilft auch die Nummer gegen Kummer, 116 111."),
])

for path, (h, blocks) in P.items():
    write(path, h, blocks)
print("ok", len(P))
