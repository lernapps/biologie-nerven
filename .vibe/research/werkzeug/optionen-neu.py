"""Einmaliges Werkzeug: ordnet die Optionen einzelner Auswahlfragen neu und ersetzt ihre Texte.
Struktur: ID -> Liste von (alter Textanfang, neuer Text) in der neuen Reihenfolge."""
import glob
import re

PLAN = {
 "kurve-deuten": [("Der Körper verbraucht", "Der Körper verbraucht den Zucker in den Zellen sofort vollständig, darum fällt der Wert."), ("Glukagon baut", "Glukagon baut den überschüssigen Zucker im Blut ab und senkt so den Wert wieder."), ("Insulin lässt", "Insulin lässt Zellen Zucker aufnehmen, Leber und Muskeln speichern ihn.")],
 "sport-vorhersage": [("Es wird mehr Glukagon", "Mehr Glukagon wird abgegeben, die Leber gibt Zucker ins Blut ab."), ("Mehr Insulin", "Mehr Insulin wird abgegeben, damit die Muskeln mehr Zucker aus dem Blut aufnehmen."), ("Nichts, der Körper", "Nichts geschieht, denn der Körper hat dafür keinen Ausgleich und wartet aufs Essen.")],
 "thermostat-grenze": [("Ein Thermostat hat keinen", "Ein Thermostat hat keinen Sollwert, der Körper dagegen hat einen festen Sollwert."), ("Der Körper hat zwei", "Der Körper hat zwei Gegenspieler-Hormone, der Thermostat nur eine Heizung."), ("Der Körper misst", "Der Körper misst seinen Wert gar nicht, der Thermostat misst die Temperatur ständig.")],
 "insulin-vergessen": [("Sein Blutzucker sinkt", "Sein Blutzucker sinkt, weil sein Körper die Kohlenhydrate aus dem Brötchen nicht aufnimmt."), ("Sein Blutzucker bleibt gleich", "Sein Blutzucker bleibt gleich, weil das Glukagon den Zucker im Blut sofort abbaut."), ("Sein Blutzucker steigt", "Sein Blutzucker bleibt hoch, weil die Zellen ohne Insulin kaum Zucker aufnehmen.")],
 "telefon-rundbrief": [("Die Hand zieht", "Die Hand zieht sich blitzschnell von einer heißen Herdplatte zurück."), ("Die Augenlider", "Die Augenlider schließen sich, wenn Staub ins Auge fliegt."), ("Mia fängt", "Mia fängt einen Ball, den Jona ihr zuwirft."), ("Der Körper stellt", "Der Körper wächst im Jugendalter über viele Wochen und Monate.")],
 "huelle-zerstoert": [("Das Signal wird langsamer", "Das Signal wird langsamer weitergeleitet oder kommt gar nicht an."), ("Die Dendriten", "Die Dendriten dieser Zellen können keine Signale mehr empfangen."), ("Das Signal läuft rückwärts", "Das Signal läuft rückwärts zum Zellkörper zurück statt nach vorn."), ("Das Signal wird stärker", "Das Signal wird stärker, weil die Hülle nicht mehr bremst.")],
 "zelle-vergleich": [("Zelle B", "Zelle B, weil die Verzweigungen viel Platz für Kontakte bieten."), ("Zelle A", "Zelle A, weil kurze Dendriten die Signale schneller aufnehmen können."), ("Beide gleich", "Beide gleich, weil der Zellkörper alle Signale selbst aufnimmt.")],
 "rezeptoren-blockiert": [("Das Signal springt", "Das Signal springt am Wirkstoff vorbei und erreicht die Empfängerzelle trotzdem."), ("Die Botenstoffe werden abgegeben", "Botenstoffe werden abgegeben, finden keine freien Rezeptoren, und es entsteht kein Signal."), ("Die Bläschen geben keine", "Die Bläschen geben keine Botenstoffe mehr ab, weil sie den Wirkstoff erkennen."), ("Das Signal läuft rückwärts", "Das Signal läuft rückwärts in die sendende Zelle zurück und bleibt dort.")],
 "abbau-gehemmt": [("Die Empfängerzelle bekommt gar", "Die Empfängerzelle bekommt gar kein Signal mehr, weil der Abbau fehlt."), ("Die Bläschen werden", "Die Bläschen werden kleiner und geben weniger Botenstoff ab."), ("Die Botenstoffe bleiben", "Die Botenstoffe bleiben im Spalt, und das Signal bleibt an.")],
 "richtung": [("Der Spalt ist so schmal", "Der Spalt ist so schmal, dass nur eine Richtung hindurchpasst."), ("Bläschen mit Botenstoffen", "Bläschen gibt es nur im Endknöpfchen, Rezeptoren nur in der Empfängerzelle."), ("Nerven leiten", "Nerven leiten Signale grundsätzlich nur nach vorn, das ist ein Naturgesetz.")],
 "kurzsichtig-deuten": [("Vor der Netzhaut", "Vor der Netzhaut, Entferntes sieht sie unscharf."), ("Hinter der Netzhaut", "Hinter der Netzhaut, und alles sieht sie unscharf."), ("Auf der Netzhaut", "Auf der Netzhaut, und sie sieht trotzdem unscharf.")],
 "daemmerung": [("Die Linse ist", "Die Linse ist im Dunkeln zu flach und lässt darum keine Farben mehr durch."), ("Für Farben", "Für Farben brauchen Zapfen mehr Licht, Stäbchen sehen nur hell und dunkel."), ("Die Pupille ist weit", "Die Pupille ist weit, darum reicht das Licht für Farben leider nicht aus.")],
 "pupille-fall": [("Die Pupille wird weit", "Die Pupille wird weit, damit mehr Licht auf die Netzhaut gelangt."), ("Die Linse wird dicker", "Die Linse wird dicker, damit das helle Bild schärfer auf der Netzhaut liegt."), ("Die Pupille wird eng", "Die Pupille wird eng, damit nicht zu viel Licht auf die Netzhaut fällt.")],
 "kette-unterbrochen": [("Er hört alles lauter", "Er hört alles lauter, weil das Trommelfell dann ganz frei schwingen kann."), ("Er hört kaum noch", "Er hört kaum noch etwas, weil die Schwingung die Schnecke nicht erreicht."), ("Er hört gar nichts", "Er hört überhaupt nichts mehr, weil der Hörnerv dann kein Signal bekommt.")],
 "piepen-konzert": [("Das Piepen zeigt", "Das Piepen zeigt, dass die Haarzellen sich erholt haben und nun besser hören."), ("Schäden gibt es", "Schäden gibt es erst, wenn es wehtut, und davon hat Jona nichts gemerkt."), ("Das Piepen war", "Das Piepen war ein Warnsignal, denn laute Musik kann Haarzellen schädigen.")],
 "nerv-durchtrennt": [("Der Daumen zuckt zurück", "Der Daumen zuckt zurück, weil der Reflex nur den motorischen Nerv braucht."), ("Der Daumen zuckt langsamer", "Der Daumen zuckt langsamer zurück, weil dann das Gehirn den Weg übernimmt."), ("Der Daumen bleibt", "Er bleibt liegen, weil im Rückenmark kein Signal vom Daumen ankommt."), ("Der Muskel am Daumen", "Der Muskel am Daumen kann sich gar nicht mehr zusammenziehen.")],
 "nerven-langsam": [("Hormone sind schneller", "Hormone sind schneller als Nerven, weil sie direkt im Blut schwimmen."), ("Hormone laufen", "Hormone laufen mit dem Blut zu allen Zellen mit Rezeptor, nicht an Nerven."), ("Hormone wirken nur", "Hormone wirken nur im Gehirn, weil sie dort allein gebildet werden.")],
}

def q(text):
    return '"' + text.replace('"', '\\"') + '"' if ": " in text or text.startswith(("-", "?")) else text

for path in glob.glob("src/*/*.yaml"):
    lines = open(path, encoding="utf-8").read().split("\n")
    out, i, changed = [], 0, False
    while i < len(lines):
        out.append(lines[i])
        m = re.match(r"^(\s*)id: (\S+)\s*$", lines[i])
        if m and m.group(2) in PLAN:
            # find "options:" below
            j = i + 1
            while not lines[j].strip().startswith("options:"):
                out.append(lines[j]); j += 1
            out.append(lines[j])
            indent = len(lines[j]) - len(lines[j].lstrip())
            j += 1
            units, cur = [], None
            while j < len(lines) and (lines[j].strip() == "" or len(lines[j]) - len(lines[j].lstrip()) > indent or lines[j].lstrip().startswith("- ") and len(lines[j]) - len(lines[j].lstrip()) == indent):
                if lines[j].lstrip().startswith("- text:") and len(lines[j]) - len(lines[j].lstrip()) == indent + 2 or (lines[j].lstrip().startswith("- text:")):
                    cur = [lines[j]]; units.append(cur)
                elif cur is not None:
                    cur.append(lines[j])
                j += 1
            def text_of(u):
                t = u[0].split("- text:", 1)[1].strip()
                return t.strip('"')
            ordered = []
            for start, new in PLAN[m.group(2)]:
                u = next(u for u in units if text_of(u).startswith(start))
                lead = u[0].split("- text:")[0]
                ordered.append([f"{lead}- text: {q(new)}"] + u[1:])
            assert len(ordered) == len(units), (m.group(2), len(ordered), len(units))
            for u in ordered:
                out.extend(u)
            i = j
            changed = True
            continue
        i += 1
    if changed:
        open(path, "w", encoding="utf-8").write("\n".join(out))
        print("geändert:", path)
