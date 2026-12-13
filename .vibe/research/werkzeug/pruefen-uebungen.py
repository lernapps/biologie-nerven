"""Prüft die Übungen aller Seiten auf typische Schwächen (Nachtrag 4): Platz und Länge der richtigen Option,
Wörter der Frage in der richtigen Option, „immer/nie“ nur in falschen Optionen, Anteil der Auswahlfragen je Seite.
Aufruf: python3 .vibe/research/werkzeug/pruefen-uebungen.py   (im App-Ordner)"""
import glob
import re
import yaml

def blocks(items):
    for b in items or []:
        yield b
        if isinstance(b, dict) and "blocks" in b:
            yield from blocks(b["blocks"])

def words(text):
    return {w for w in re.findall(r"[A-Za-zÄÖÜäöüß]{5,}", text.lower())}

total = {"single-choice": 0, "multiple-choice": 0}
firsts = 0
longest = 0
for path in sorted(glob.glob("src/*/*.yaml")):
    if path.endswith("chapter.yaml"):
        continue
    page = yaml.safe_load(open(path, encoding="utf-8"))
    kinds = []
    for b in blocks(page.get("blocks")):
        t = b.get("type") if isinstance(b, dict) else None
        if t in ("single-choice", "multiple-choice", "true-false", "number", "ordering", "matching", "generated", "open-task"):
            kinds.append(t)
        if t not in ("single-choice", "multiple-choice"):
            continue
        opts = b["options"]
        correct = [i for i, o in enumerate(opts) if o["correct"]]
        total[t] += 1
        if t == "single-choice":
            firsts += correct[0] == 0
            lens = [len(o["text"]) for o in opts]
            if lens[correct[0]] == max(lens):
                longest += 1
                print(f"{path} {b['id']}: richtige Option ist die längste")
            q = words(b["text"])
            echo = q & words(opts[correct[0]]["text"])
            if echo:
                print(f"{path} {b['id']}: Wörter der Frage in der richtigen Option: {sorted(echo)}")
        absolut = re.compile(r"\b(immer|nie|niemals|nur|jederzeit|alle)\b", re.I)
        right = [o for o in opts if o["correct"]]
        wrong = [o for o in opts if not o["correct"]]
        if any(absolut.search(o["text"]) for o in wrong) and not any(absolut.search(o["text"]) for o in right):
            print(f"{path} {b['id']}: Absolutwörter nur in falschen Optionen")
    print(f"{path}: {len(kinds)} Übungen {kinds}")
print("single-choice richtig an Platz 1:", firsts, "von", total["single-choice"], "| längste richtig:", longest)
