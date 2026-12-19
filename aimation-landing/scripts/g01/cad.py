"""Generate G01 housing concept solids with pythonocc-core (units mm).

Run python cad.py <output-directory> [3|4] using an environment with OCC.Core.
Same dimension source as render.cjs. The B-rep omits cosmetic edge rounding,
separate hardware, seals, bearings and electronics. Not a tool-release drawing.
"""
import math
from pathlib import Path
import subprocess
import sys
import tempfile

from OCC.Core.BRepAlgoAPI import BRepAlgoAPI_Cut, BRepAlgoAPI_Fuse
from OCC.Core.BRepBuilderAPI import (BRepBuilderAPI_MakeEdge, BRepBuilderAPI_MakeWire,
                                     BRepBuilderAPI_MakePolygon, BRepBuilderAPI_Transform)
from OCC.Core.BRepClass3d import BRepClass3d_SolidClassifier
from OCC.Core.BRepCheck import BRepCheck_Analyzer
from OCC.Core.BRepOffsetAPI import BRepOffsetAPI_ThruSections
from OCC.Core.BRepPrimAPI import BRepPrimAPI_MakeCylinder, BRepPrimAPI_MakeCone
from OCC.Core.GC import GC_MakeArcOfCircle
from OCC.Core.IFSelect import IFSelect_RetDone
from OCC.Core.STEPControl import STEPControl_AsIs, STEPControl_Reader, STEPControl_Writer
from OCC.Core.TopAbs import TopAbs_IN, TopAbs_OUT, TopAbs_SOLID
from OCC.Core.TopExp import TopExp_Explorer
from OCC.Core.TopTools import TopTools_ListOfShape
from OCC.Core.gp import gp_Ax1, gp_Ax2, gp_Dir, gp_Pnt, gp_Trsf, gp_Vec


def axes(x, y, z):
    return gp_Ax2(gp_Pnt(x, y, z), gp_Dir(0, 0, 1))


def cylinder(x, y, r, z, top):
    return BRepPrimAPI_MakeCylinder(axes(x, y, z), r, top - z).Shape()


def loft(first, last):
    body = BRepOffsetAPI_ThruSections(True, True, 1.e-7)
    body.AddWire(first)
    body.AddWire(last)
    body.Build()
    return body.Shape()


def rounded(x, y, a, b, r, z):
    contour = BRepBuilderAPI_MakeWire()
    arcs = []
    for i, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
        cx, cy = x + sx * (a-r), y + sy * (b-r)
        arc = []
        for j in range(3):
            ang = (2*i+j) * math.pi/4
            arc.append(gp_Pnt(cx+r*math.cos(ang), cy+r*math.sin(ang), z))
        arcs.append(arc)
    for i, arc in enumerate(arcs):
        before = arcs[i-1][-1]
        if before.Distance(arc[0]) > 1.e-6:
            contour.Add(BRepBuilderAPI_MakeEdge(before, arc[0]).Edge())
        contour.Add(BRepBuilderAPI_MakeEdge(GC_MakeArcOfCircle(*arc).Value()).Edge())
    return contour.Wire()


def profile(x, y, a, b, r, z, top, taper):
    if a == b == r:
        if not taper:
            return cylinder(x, y, r, z, top)
        return BRepPrimAPI_MakeCone(axes(x, y, z), r-taper, r, top-z).Shape()
    return loft(rounded(x, y, a-taper, b-taper, r-taper, z), rounded(x, y, a, b, r, top))


def side(shape):
    tr = gp_Trsf()
    tr.SetRotation(gp_Ax1(gp_Pnt(), gp_Dir(1, 0, 0)), math.pi/2)
    tr.SetTranslationPart(gp_Vec(23, -39, 14))
    return BRepBuilderAPI_Transform(shape, tr, True).Shape()


def shell(x, y, a, b, r, z, top, wall, taper, core, transverse):
    result = profile(x, y, a, b, r, z, top, taper)
    if wall:
        hole = profile(x, y, a-wall, b-wall, max(.001, r-wall), z, top, core)
        result = BRepAlgoAPI_Cut(result, hole).Shape()
    return side(result) if transverse else result


def rib(x, y, x1, y1, z, h, h1, width):
    length = math.hypot(x1-x, y1-y)
    dx, dy = (y-y1)/length, (x1-x)/length
    def end(u, v, height):
        line = BRepBuilderAPI_MakePolygon()
        for k, level in [(-.58, z), (.58, z), (.5, height), (-.5, height)]:
            line.Add(gp_Pnt(u+dx*k*width, v+dy*k*width, level))
        line.Close()
        return line.Wire()
    return loft(end(x, y, h), end(x1, y1, h1))


def combine(parts):
    args, tools = TopTools_ListOfShape(), TopTools_ListOfShape()
    args.Append(parts[0])
    for part in parts[1:]:
        tools.Append(part)
    op = BRepAlgoAPI_Fuse()
    op.SetArguments(args)
    op.SetTools(tools)
    op.SetFuzzyValue(1.e-6)
    op.Build()
    if not op.IsDone():
        raise ValueError('Fusion failed')
    return op.Shape()


def check(part, expected, label):
    solids = TopExp_Explorer(part, TopAbs_SOLID)
    count = 0
    while solids.More():
        count += 1
        solids.Next()
    if count != expected or not BRepCheck_Analyzer(part).IsValid():
        raise ValueError(f'{label}: {count} solids, valid={BRepCheck_Analyzer(part).IsValid()}')
    print(label, count, 'valid', flush=True)


def check_sections(shape, locations, d):
    """Check inside/outside on the reimported STEP, including all six webs."""
    probe = BRepClass3d_SolidClassifier(shape)

    def point(x, y, z, inside):
        probe.Perform(gp_Pnt(x, y, z), 1.e-5)
        if probe.State() != (TopAbs_IN if inside else TopAbs_OUT):
            raise ValueError(f'Unexpected material at sample {(x, y, z)}')

    for x, y in locations:
        sign = 1 if y > 0 else -1
        for z in [8, 19, 25]:
            point(x, 32.7 * sign, z, True)
            point(x + 1.35, 32.7 * sign, z, False)
        point(x, y, 21, False)
        for radius, z, outer in [(.4 * d, 27, False), (.525 * d, 28.7, False),
                                 (d, 28.7, True), (.55 * d, 33, False)]:
            point(x + radius - .02, y, z, outer)
            point(x + radius + .02, y, z, not outer)
        point(x, 35.9 * sign, 28, True)
        point(x, 37.4 * sign, 28, False)
    point(23, -38, 14, False)
    point(-20, 0, 9, False)


def write(output, d):
    with tempfile.TemporaryDirectory() as work:
        program = str(Path(work) / 'g01')
        subprocess.run(['c++', '-std=c++17', str(Path(__file__).with_name('assembly.cpp')),
                        '-o', program], check=True)
        data = subprocess.check_output([program, '0', '120', '8', str(d)], text=True)
    sections = {'base': [], 'cover': [], 'axes': []}
    for line in data.splitlines():
        if line in sections:
            name = line
        elif name == 'axes':
            sections[name].append(tuple(map(float, line.split())))
        else:
            kind, material, _cut, *values = line.split()
            # Bearings and seal liners are separate parts. The thin dark lining
            # in each clearance hole only represents bore shading.
            if name == 'cover' and (material in ('4', '5') or
                                    (kind == 'profile' and float(values[7]) < .1 and
                                     float(values[7]) > 0)):
                continue
            sections[name].append((rib if kind == 'rib' else shell)(*map(float, values)))
    if len(sections['axes']) != 6:
        raise ValueError('Expected six cover fixings')
    writer = STEPControl_Writer()
    for name in ['base', 'cover']:
        body = combine(sections[name])
        if name == 'base':
            window = side(profile(0, 0, 13.30, 5.10, 1.6, -5, 2, 0))
            body = BRepAlgoAPI_Cut(body, window).Shape()
            body = BRepAlgoAPI_Cut(body, cylinder(-20, 0, 8, -1, 18)).Shape()
        else:
            body = BRepAlgoAPI_Cut(body, cylinder(-20, 0, 10.22, 28, 43)).Shape()
            for x, y in sections['axes']:
                body = BRepAlgoAPI_Cut(body, cylinder(x, y, d*.55, 28, 38)).Shape()
        check(body, 1, name)
        writer.Transfer(body, STEPControl_AsIs)
    output.mkdir(exist_ok=True, parents=True)
    target = str(output / f'G01-PT{d}0.step')
    if writer.Write(target) != IFSelect_RetDone:
        raise ValueError('STEP export failed')
    reader = STEPControl_Reader()
    if reader.ReadFile(target) != IFSelect_RetDone:
        raise ValueError('STEP import failed')
    reader.TransferRoots()
    check(reader.OneShape(), 2, target)
    check_sections(reader.OneShape(), sections['axes'], d)


if __name__ == '__main__':
    size = int(sys.argv[2]) if len(sys.argv)>2 else 3
    if size not in (3, 4):
        raise ValueError('Expected 3 or 4 mm')
    write(Path(sys.argv[1]), size)
