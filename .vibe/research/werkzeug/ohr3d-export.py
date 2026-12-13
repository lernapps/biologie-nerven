# Holt die Teile des rechten Ohrs aus der Blender-Datei von Z-Anatomy (CC BY-SA 4.0) und schreibt je Teil eine OBJ-Datei
# (Dreiecke, Weltkoordinaten in Metern, Modifikatoren angewendet). Danach baut ohr3d.mjs daraus src/models/ohr.glb.
#
# Quelle: https://github.com/Z-Anatomy/Models-of-human-anatomy, Datei Z-Anatomy.zip, darin Z-Anatomy/Startup.blend.
# Die ZIP-Datei ist fremd: in einem eigenen leeren Ordner entpacken. Skripte in der Blender-Datei laufen nicht mit.
#
# Aufruf (Python 3.13 mit dem Paket bpy, z. B. in einer venv: pip install bpy==5.3.1):
#   python -I .vibe/research/werkzeug/ohr3d-export.py <Pfad zu Startup.blend> <Ordner für die OBJ-Dateien>
import os
import sys

import bpy

blend, out = sys.argv[-2], sys.argv[-1]
TEILE = {
    "Tympanic membrane.r": "trommelfell",
    "Malleus.r": "hammer",
    "Incus.r": "amboss",
    "Stapes.r": "steigbuegel",
    "Cochlea.r": "schnecke",
    "Vestibule.r": "bogengaenge",
}
bpy.ops.wm.open_mainfile(filepath=blend, use_scripts=False)
os.makedirs(out, exist_ok=True)
graph = bpy.context.evaluated_depsgraph_get()
for name, datei in TEILE.items():
    obj = bpy.data.objects[name].evaluated_get(graph)
    mesh = obj.to_mesh()
    mesh.calc_loop_triangles()
    world = obj.matrix_world
    with open(os.path.join(out, datei + ".obj"), "w", encoding="utf8") as f:
        f.write(f"# {name} aus Z-Anatomy (Startup.blend), CC BY-SA 4.0\n")
        for v in mesh.vertices:
            p = world @ v.co
            f.write(f"v {p.x:.6f} {p.y:.6f} {p.z:.6f}\n")
        for t in mesh.loop_triangles:
            a, b, c = t.vertices
            f.write(f"f {a + 1} {b + 1} {c + 1}\n")
    print(f"{datei}.obj: {len(mesh.vertices)} Punkte, {len(mesh.loop_triangles)} Dreiecke ({name})")
    obj.to_mesh_clear()
