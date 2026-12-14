"""Setzt Werte von text/info/explanation/message/hint/caption in Anführungszeichen, wenn sie ': ' enthalten.
Aufruf: python3 -I .vibe/research/werkzeug/yaml-doppelpunkt.py src/seite.yaml ..."""
import re
import sys

pattern = re.compile(r"^(\s*(?:- )?(?:text|info|explanation|message|hint|caption|description|summary|title):\s+)([^\"'|>\[{#&*!%@`].*: .*)$")
for path in sys.argv[1:]:
    out = []
    changed = 0
    for line in open(path, encoding="utf-8").read().split("\n"):
        m = pattern.match(line)
        if m:
            value = m.group(2).replace("\\", "\\\\").replace('"', '\\"')
            line = f'{m.group(1)}"{value}"'
            changed += 1
        out.append(line)
    if changed:
        open(path, "w", encoding="utf-8").write("\n".join(out))
        print(path, changed)
