"""Reproduce the two blog examples using pythonocc-core (tested with 7.8.1.1).
Run with --write to refresh the public results. No project data is read.
"""
from pathlib import Path
from math import acos, asin, cos, sin, sqrt, radians, degrees, pi, isclose
import json
import sys
import OCC
from OCC.Core.BRepAlgoAPI import BRepAlgoAPI_Cut, BRepAlgoAPI_Common, BRepAlgoAPI_Fuse
from OCC.Core.BRepBuilderAPI import BRepBuilderAPI_Transform
from OCC.Core.BRepCheck import BRepCheck_Analyzer
from OCC.Core.BRepExtrema import BRepExtrema_DistShapeShape
from OCC.Core.BRepGProp import brepgprop
from OCC.Core.BRepPrimAPI import BRepPrimAPI_MakeBox, BRepPrimAPI_MakeCylinder
from OCC.Core.GProp import GProp_GProps
from OCC.Core.gp import gp_Ax1, gp_Ax2, gp_Dir, gp_Pnt, gp_Trsf

z = gp_Dir(0, 0, 1)


def cylinder(x, y, bottom, radius, height):
    return BRepPrimAPI_MakeCylinder(gp_Ax2(gp_Pnt(x, y, bottom), z), radius, height).Shape()


def volume(part):
    assert BRepCheck_Analyzer(part).IsValid()
    props = GProp_GProps()
    brepgprop.VolumeProperties(part, props)
    return props.Mass()


def save(name, data):
    path = Path(__file__).resolve().parents[1] / 'public' / 'belege' / 'geometrie' / (name + '.json')
    result = json.dumps(dict(pythonocc=OCC.VERSION, **data), indent=2, ensure_ascii=False) + '\n'
    if '--write' in sys.argv:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(result, encoding='utf8')
    else:
        assert path.read_text(encoding='utf8') == result, path
    print(name, 'OK')


def plate(offset):
    part = BRepPrimAPI_MakeBox(100., 60., 10.).Shape()
    for x, y in ((20, 15), (20, 45), (80, 15), (80 + offset, 45)):
        part = BRepAlgoAPI_Cut(part, cylinder(x, y, -1, 5, 12)).Shape()
    return part


reference = plate(0)
rows = []
for d in range(9):
    changed = plate(d)
    excess = volume(BRepAlgoAPI_Cut(changed, reference).Shape())
    missing = volume(BRepAlgoAPI_Cut(reference, changed).Shape())
    expected = 10 * (25*pi - 50*acos(d/10) + d/2*sqrt(100-d*d))
    assert isclose(volume(changed), 60000-1000*pi, abs_tol=1e-6)
    assert all(isclose(v, expected, abs_tol=1e-6) for v in (excess, missing))
    rows.append(dict(versatz_mm=d, volumen_mm3=round(volume(changed), 3),
                     hinzu_mm3=round(excess, 3), entfernt_mm3=round(missing, 3)))
save('bohrung', dict(modell='Platte 100 × 60 × 10 mm. Vier Durchgangsbohrungen Ø 10 mm. '
     'Nur der Mittelpunkt (80, 45) wird in +X verschoben. Ursprung links unten.', werte=rows))

# Capsule in z = [0,8]. The fixed pin passes through the full lever height.
arm = BRepPrimAPI_MakeBox(gp_Pnt(0, -8, 0), 80, 16, 8).Shape()
for x in (0, 80):
    arm = BRepAlgoAPI_Fuse(arm, cylinder(x, 0, 0, 8, 8)).Shape()
assert isclose(volume(arm), (80*16+pi*64)*8)
rows = []
for radius in (60, 100):
    pin = cylinder(radius/sqrt(2), radius/sqrt(2), -2, 6, 12)
    for angle in (0, 30, 31, 32, 45, 58, 59, 60, 90):
        rotation = gp_Trsf()
        rotation.SetRotation(gp_Ax1(gp_Pnt(0, 0, 0), z), radians(angle))
        lever = BRepBuilderAPI_Transform(arm, rotation, True).Shape()
        common = volume(BRepAlgoAPI_Common(lever, pin).Shape())
        dist = BRepExtrema_DistShapeShape(lever, pin)
        assert dist.IsDone()
        delta = radians(angle-45)
        gap = sqrt((radius*sin(delta))**2 + max(0, radius*cos(delta)-80)**2) - 14
        assert isclose(dist.Value(), max(0, gap), abs_tol=1e-6)
        assert (common > 0) == (gap < 0)
        rows.append(dict(stiftabstand_mm=radius, winkel_grad=angle,
                         freiraum_mm=round(dist.Value(), 3), schnittvolumen_mm3=round(common, 3)))
save('hebel', dict(modell='Hebel mit runden Enden R8, Mittenabstand 80 mm, Dicke 8 mm. '
     'Stift Ø 12 mm bei 45°, über die gesamte Hebelhöhe. Starre Nenngeometrie.',
     beruehrung_grad_bei_60_mm=[round(45+s*degrees(asin(14/60)), 4) for s in (-1, 1)], stichproben=rows))
