"""Tel Aviv kit. Facade pieces face +z, the wall is z = 0 and the origin is the middle of the cell's lower edge."""
from core import *
import mats
from core import mat
mat('plaster', 0xe6e0d4, .82, 0, 0, 1); mat('conc', 0xa09d9c, .85); mat('concL', 0xc4bfb7, .8); mat('frameW', 0xe9ebee, .4, .1); mat('frameD', 0x23272f, .4, .5); mat('shut', 0xc9c2b2, .55, .1); mat('shutG', 0x8f979c, .5, .2); mat('acW', 0xdcdcd6, .5); mat('green', 0x2f6b34, .8); mat('greenL', 0x4b8a3c, .8); mat('greenD', 0x1f4a2b, .85); mat('terra', 0xa9532f, .8); mat('flP', 0xd9468f, .7); mat('flR', 0xe0452f, .7); mat('wood', 0x9a653c, .55); mat('woodD', 0x5c3a22, .6); mat('bglass', 0x5f7f92, .06, .55); mat('warm', 0xffc07a, .4, 0, 5); mat('cool', 0xcfe4ff, .4, 0, 5); mat('cl1', 0xe8e6df, .9); mat('cl2', 0x3c6ea8, .9); mat('cl3', 0xc4473a, .9); mat('cl4', 0xe0b13a, .9)
mat('solar', 0x0b1a3a, .08, .5); mat('tankW', 0xe8eaec, .35, .1); mat('copper', 0xb4714a, .35, .8); mat('red', 0xc8261e, .4); mat('awnA', 0xb8332e, .85); mat('awnB', 0x2a4c86, .85); mat('awnW', 0xe9e4d8, .85); mat('stone', 0x8d877e, .7); mat('brass', 0xc9a04e, .28, .9); mat('mesh', 0x7f8797, .4, .8); mat('pet', 0x8fc7e6, .15, .1); mat('blueB', 0x2459b0, .5); mat('orangeB', 0xe07a24, .5); mat('soil', 0x33241a, .95); mat('cream', 0xefe7d6, .6); mat('black', 0x0b0c10, .6)
class Face(Prop):  # wall behind instead of ground below
    def __init__(s, n, lo=.35, **k): super().__init__(n, lo, ground=False, **k); s.wall = True
def leafy(k, m, x, y, z, r, n, seed, flat=1.):  # shrub from bent leaves
    g = np.random.default_rng(seed)
    for i in range(n):
        d = g.standard_normal(3); d /= np.linalg.norm(d); d[1] = abs(d[1]) * flat; p = np.array((x, y, z)) + d * r * g.uniform(.45, 1); t = np.cross(d, g.standard_normal(3)); t /= np.linalg.norm(t); w = r * g.uniform(.16, .28); l = w * 2.0; k.put(m[i % len(m)], [p - t * w * .5, p + d * l * .5 - (0, l * .1, 0), p + t * w * .5, p + d * l - (0, l * .35, 0) + t * w * .1], [(0, 1, 2), (0, 3, 1), (1, 3, 2)])
def pot(k, x, y, z, s=1., m='terra', seed=1, fl=None): k.lathe(m, [(.09 * s, 0), (.13 * s, .20 * s), (.145 * s, .20 * s), (.145 * s, .24 * s), (.12 * s, .24 * s), (.115 * s, .21 * s)], 14, (x, y, z)); k.cyl('soil', .115 * s, .115 * s, .01, x, y + .205 * s, z, seg=10, bev=0); leafy(k, ['green', 'greenL', 'greenD'], x, y + .30 * s, z, .20 * s, 34, seed); fl and leafy(k, [fl], x, y + .36 * s, z, .20 * s, 12, seed + 9)
def slats(k, m, x0, x1, y0, y1, z, p=.052):
    n = max(1, round((y1 - y0) / p)); p = (y1 - y0) / n; V, F_ = [], []
    for i in range(n): a = y0 + i * p; b = len(V); V += [(x, y, zz) for x in (x0, x1) for y, zz in ((a, z), (a + p * .12, z + .014), (a + p * .82, z + .014), (a + p, z))]; F_ += [(b + j, b + 4 + j, b + 5 + j, b + 1 + j) for j in range(3)]
    k.put(m, V, F_)
def window(k, W=1.02, y0=.64, y1=2.75, m='frameW', sh=0, sm='shut', mull=(0,)):
    f = .065; b = k.box
    for q in (1, -1): b(m, f, y1 - y0, .10, q * (W - f / 2 + .01), (y0 + y1) / 2, .04, .008); b('conc', .07, y1 - y0 + .1, .05, q * (W + .045), (y0 + y1) / 2, .02, .006)
    b(m, 2 * W, f, .10, 0, y0 + f / 2 - .01, .04, .008); b(m, 2 * W, .05, .10, 0, y1 - .20, .04, .008)
    for x in mull: b(m, .055, y1 - y0 - .2, .07, x, (y0 + y1) / 2 - .1, .035, .006)
    b(sm, 2 * W + .08, .22, .17, 0, y1 - .06, .07, .015); b('concL', 2 * W + .24, .07, .24, 0, y0 - .045, .10, .012); b('gap', 2 * W + .2, .012, .01, 0, y0 - .086, .20, .002)
    if sh: ye = y1 - .16 - (y1 - y0 - .2) * sh; slats(k, sm, -W + .05, W - .05, ye, y1 - .15, .075); b(sm, 2 * W - .1, .045, .035, 0, ye, .082, .006)
def ac(k, x, y, s=1.):
    b = k.box; b('acW', .82, .56, .30, x, y + .30, .23, .025); k.cyl('black', .215, .215, .012, x - .13, y + .30, .384, rx=PI / 2, seg=22, bev=0); 
    for r in (.21, .15, .09): k.torus('acW', r, .006, x - .13, y + .30, .396, 20, 4)
    for i in range(6): a = i * PI / 3; k.rod('acW', (x - .13, y + .30, .396), (x - .13 + .21 * math.cos(a), y + .30 + .21 * math.sin(a), .394), .005, 4)
    for i in range(7): b('shutG', .20, .008, .008, x + .26, y + .14 + i * .05, .384, .001)
    for q in (-.28, .28): b('steelD', .035, .035, .40, x + q, y, .20, .004); b('steelD', .03, .24, .03, x + q, y - .12, .02, .004)
    k.tube('cl1', [(x + .41, y + .2, .16), (x + .52, y + .22, .10), (x + .55, y + .5, .04), (x + .55, y + .95, .03)], .018, m=6, sub=4)
def windows():
    a = Face('winA'); window(a)
    a = Face('winB'); window(a, sh=.45); 
    a = Face('winC'); window(a, sh=.18, sm='shutG', m='frameD', mull=(-.34, .34)); ac(a, -.35, .03)
    a = Face('winD'); window(a, sh=.88)
    a = Face('winE'); window(a, m='frameD', sm='shutG')  # flower box under the window
    a.box('terra', 1.7, .20, .24, 0, .52, .22, .02)
    for i in range(6): leafy(a, ['green', 'greenL', 'greenD'], -.7 + i * .28, .64, .22, .17, 30, i, .8); leafy(a, ['flP', 'flR'][i % 2:i % 2 + 1], -.7 + i * .28, .70, .24, .17, 10, i + 30)
    a = Face('winF'); window(a, sh=.30)  # laundry
    for q in (1, -1): a.box('steelD', .03, .03, .62, q * .95, .48, .31, .004); a.rod('steelD', (q * .95, .30, .02), (q * .95, .47, .45), .009, 5)
    for z in (.28, .42, .56): a.rod('cl1', (-.95, .495, z), (.95, .495, z), .004, 4)
    g = np.random.default_rng(4)
    for i, (x, w, h, z, m) in enumerate(((-.66, .42, .62, .56, 'cl1'), (-.2, .36, .46, .56, 'cl2'), (.22, .30, .55, .56, 'cl3'), (.62, .44, .50, .56, 'cl1'), (-.4, .5, .5, .42, 'cl4'), (.35, .46, .6, .42, 'cl2'))):
        n = 6; V = [(x + w * (j / n - .5), .50 - h * r, z + .022 * math.sin(j * 1.9 + i + r * 1.5) * (.3 + r)) for r in (0, .5, 1) for j in range(n + 1)]; a.put(m, V, [(r * (n + 1) + j, r * (n + 1) + j + 1, (r + 1) * (n + 1) + j + 1, (r + 1) * (n + 1) + j) for r in range(2) for j in range(n)], smooth=3)
def slab(k, W, D, r=.03, m='plaster'): k.ext(rr(-W / 2, 0, W, D, r, 4) if r < .1 else [(-W / 2, 0), (W / 2, 0)] + [(W / 2 - r + r * math.cos(t), D - r + r * math.sin(t)) for t in np.linspace(0, PI / 2, 8)] + [(-W / 2 + r + r * math.cos(t), D - r + r * math.sin(t)) for t in np.linspace(PI / 2, PI, 8)], m, .20, 0, .012, p=(0, 0, 0), r=(PI / 2, 0, 0))
def balcony(name, kind, W=2.86, D=1.25, seed=1):
    k = Face(name, lo=.4, ao=1.1); b = k.box; slab(k, W, D, .03 if kind < 2 else .42); b('conc', W - .1, .01, D - .1, 0, .006, D / 2, .002)
    # doors behind: tall frame over the lit window
    for x in (-1.02, 0, 1.02): b('frameW', .07, 2.62, .09, x, 1.33, .04, .008)
    b('frameW', 2.1, .07, .10, 0, 2.64, .04, .008); b('shut', 2.2, .20, .16, 0, 2.76, .07, .015); b('frameW', 2.1, .52, .05, 0, .30, .03, .008)
    k.lathe('warm', [(0, 0), (.09, .012), (.10, .05)], 14, (.0, -.26, D * .55), cap=False); k.cyl('frameW', .11, .11, .03, 0, -.21, D * .55, seg=14)
    if kind == 0:  # glass balustrade
        for q in (1, -1): b('bglass', .014, .92, D - .16, q * (W / 2 - .04), .53, D / 2, .002)
        for i in range(3): b('bglass', W / 3 - .06, .92, .014, (i - 1) * W / 3, .53, D - .04, .002)
        for i in range(4): x = (i - 1.5) * (W / 3) * .985; b('alu', .045, .24, .05, x, .08, D - .04, .008)
        for z0, z1, x0, x1 in ((D - .04, D - .04, -W / 2 + .04, W / 2 - .04), (.02, D - .04, W / 2 - .04, W / 2 - .04), (.02, D - .04, -W / 2 + .04, -W / 2 + .04)): k.rod('alu', (x0, 1.02, z0), (x1, 1.02, z1), .026, 8)
    elif kind == 1:  # vertical bars
        for x0, z0, x1, z1 in ((-W / 2 + .04, D - .05, W / 2 - .04, D - .05), (W / 2 - .04, .02, W / 2 - .04, D - .05), (-W / 2 + .04, .02, -W / 2 + .04, D - .05)):
            L_ = math.hypot(x1 - x0, z1 - z0); n = round(L_ / .115); k.rod('frameD', (x0, 1.04, z0), (x1, 1.04, z1), .024, 8); k.rod('frameD', (x0, .10, z0), (x1, .10, z1), .014, 6)
            for i in range(n + 1): t = i / n; X, Z = x0 + (x1 - x0) * t, z0 + (z1 - z0) * t; k.rod('frameD', (X, .10, Z), (X, 1.03, Z), .0085, 4)
    else:  # Bauhaus: rounded solid parapet with a shadow gap and a pipe rail
        r = .42; path = [(-W / 2 + .05, .02)] + [(-W / 2 + .05 + (r - .05) * (1 - math.cos(t)), D - r + (r - .05) * math.sin(t)) for t in np.linspace(0, PI / 2, 7)] + [(W / 2 - .05 - (r - .05) * (1 - math.cos(t)), D - r + (r - .05) * math.sin(t)) for t in np.linspace(PI / 2, 0, 7)] + [(W / 2 - .05, .02)]
        k.sweep('plaster', [(x, .43, z) for x, z in path], [(-.43, -.05), (.33, -.05), (.35, -.035), (.35, .035), (.33, .05), (-.43, .05)], up=(0, 1, 0), smooth=.6); k.sweep('frameD', [(x, 1.0, z) for x, z in path], [(.02 * math.cos(t), .02 * math.sin(t)) for t in np.linspace(0, 2 * PI, 7)[:-1]]); [k.rod('frameD', (x, .76, z), (x, 1.0, z), .012, 5) for x, z in path[::3]]
    if seed % 2: pot(k, -1.12, .01, .95 if kind < 2 else .75, 1.35, seed=seed, fl='flP'); pot(k, -1.08, .01, .5, 1.0, 'concL', seed + 3)
    if seed % 3 == 1:  # chairs and table
        k.cyl('frameW', .27, .27, .025, .55, .70, .70, seg=20); k.rod('frameD', (.55, 0, .7), (.55, .70, .7), .02, 7); k.cyl('frameD', .18, .18, .02, .55, .015, .7, seg=16); chair(k, .98, .72, -PI / 2)
    if seed % 3 == 2: ac(k, .85, .16); 
    if seed % 3 == 0: k.box('wood', .5, .04, 1.0, .8, .40, .62, .01); k.box('cl2', .48, .10, .95, .8, .47, .62, .04); [k.box('frameD', .04, .4, .04, .8 + x, .20, .62 + z, .005) for x in (-.2, .2) for z in (-.45, .45)]
def chair(k, x, z, yaw, m='frameD', y=0.):
    with k.at((x, y, z), (0, yaw, 0)):
        k.box(m, .38, .025, .38, 0, .45, 0, .01); k.tube(m, [(-.18, .45, -.19), (-.17, .84, -.24), (.17, .84, -.24), (.18, .45, -.19)], .012, m=5, sub=3); [k.box(m, .30, .05, .012, 0, .62 + i * .09, -.215 - i * .012, .004) for i in range(3)]
        for q in (1, -1): k.rod(m, (q * .17, .45, .17), (q * .19, 0, .20), .011, 5); k.rod(m, (q * .17, .45, -.17), (q * .19, 0, -.21), .011, 5)
def office():
    k = Face('fins', lo=.5)  # curtain wall, two 1.5 m bays
    for x in (-1.5, -.75 * 0, ): k.box('frameD', .06, 3.5, .20, x, 1.75, .10, .01)
    k.box('alu', .02, 3.5, .02, -1.5, 1.75, .21, .004); k.box('alu', .02, 3.5, .02, 0, 1.75, .21, .004); k.box('shutG', 2.98, .42, .06, 0, .10, .03, .01); k.box('frameD', 3.0, .05, .16, 0, .33, .08, .008); k.box('frameD', 3.0, .05, .10, 0, 3.34, .05, .008); k.box('frameD', 1.44, .035, .06, .75, 2.52, .03, .006)
    k = Face('finsB', lo=.5); k.box('frameD', .06, 3.5, .20, -1.5, 1.75, .10, .01); k.box('frameD', .06, 3.5, .20, 0, 1.75, .10, .01); k.box('shutG', 2.98, .42, .06, 0, .10, .03, .01); k.box('frameD', 3.0, .05, .16, 0, .33, .08, .008)
    for i in range(5): k.box('alu', 2.94, .035, .30, 0, 2.3 + i * .22, .18, .008, rx=.45)
    k = Face('ribbon', lo=.5); k.box('plaster', 2.4, .10, .42, 0, .93, .20, .015); k.box('plaster', 2.4, .16, .62, 0, 2.88, .30, .015); k.box('conc', 2.4, .02, .60, 0, 2.795, .30, .004)
    for x in (-1.2, 0): k.box('frameW', .06, 1.80, .10, x, 1.88, .04, .008)
    k.box('frameW', 2.4, .05, .09, 0, 1.02, .04, .008); k.box('frameW', 2.4, .05, .09, 0, 2.75, .04, .008); k.box('frameW', 1.14, .04, .06, .6, 2.25, .03, .006); k.lathe('warm', [(0, 0), (.06, .01), (.07, .03)], 12, (0, 2.765, .4), cap=False)
    k = Face('ribbonB', lo=.45); k.box('plaster', 2.4, .10, .42, 0, .93, .20, .015); k.box('plaster', 2.4, .16, .62, 0, 2.88, .30, .015)
    for x in (-1.2, 0): k.box('frameW', .06, 1.80, .10, x, 1.88, .04, .008)
    k.box('concL', 2.3, .34, .36, 0, 1.10, .24, .03); k.box('soil', 2.2, .02, .28, 0, 1.265, .24, .004); [leafy(k, ['green', 'greenL', 'greenD'], -1. + i * .4, 1.28, .26, .24, 30, i + 50) for i in range(6)]
def drape(k, m, x, y, z, w, l, seed):  # hanging greenery
    leafy(k, m, x, y, z, w, 20, seed)
def roof():
    k = Prop('solar', lo=.4)  # the rooftop water heater every Israeli knows; collector looks to +z
    for q in (1, -1): k.rod('steelD', (q * .85, 0, .95), (q * .85, 1.30, -.42), .02, 5); k.rod('steelD', (q * .85, 0, -.42), (q * .85, 1.55, -.42), .02, 5); k.rod('steelD', (q * .85, .02, .95), (q * .85, .02, -.42), .02, 5)
    with k.at((0, .70, .30), (.78, 0, 0)):
        k.box('alu', 1.04 * 2, .09, 1.9, 0, 0, 0, .012); 
        for q in (1, -1): k.box('solar', .98, .02, 1.82, q * .515, .045, 0, .003); [k.box('copper', .012, .004, 1.8, q * .515 - .42 + i * .12, .057, 0, .001) for i in range(8)]
    k.lathe('tankW', [(0, -.80), (.20, -.79), (.27, -.74), (.285, -.70), (.285, .70), (.27, .74), (.20, .79), (0, .80)], 22, (0, 1.72, -.52), (0, 0, PI / 2), cap=False); [k.torus('alu', .288, .012, q * .45, 1.72, -.52, 24, 5, ry=PI / 2) for q in (1, -1)]
    k.tube('copper', [(.8, 1.55, -.5), (1.02, 1.5, -.3), (1.08, .8, .4), (.95, .15, .98)], .018, m=6, sub=4); k.tube('steelD', [(-.8, 1.6, -.5), (-1.0, 1.2, -.7), (-1.0, .03, -.72)], .018, m=6, sub=4)
    k = Prop('roofbox', lo=.4); k.box('plaster', 3.2, 2.5, 2.8, 0, 1.25, 0, .03); k.box('concL', 3.5, .16, 3.1, 0, 2.56, 0, .02); k.box('steelD', .9, 2.0, .05, .7, 1.0, 1.41, .01); k.box('warm', .16, .10, .08, .7, 2.2, 1.45, .02); k.box('frameW', .7, .5, .04, -.8, 1.7, 1.41, .01); k.rod('steelD', (-1.2, 2.6, -1), (-1.2, 5.8, -1), .03, 6); [k.rod('steelD', (-1.2 - .5 + .06 * i, 4.6 + .25 * i, -1), (-1.2 + .5 - .06 * i, 4.6 + .25 * i, -1), .012, 4) for i in range(5)]; k.lathe('tankW', [(0, .0), (.25, .04), (.42, .14), (.5, .22)], 20, (1.1, 3.0, .9), (1.0, .4, 0), cap=False); k.lathe('acW', [(.5, .22), (.41, .12), (.24, .02), (0, -.02)], 20, (1.1, 3.0, .9), (1.0, .4, 0), cap=False); k.rod('steelD', (1.1, 2.6, .8), (1.1, 3.05, .85), .03, 6)
    k = Prop('hvac', lo=.45)
    for i in range(2):
        x = (i - .5) * 1.5; k.box('acW', 1.3, 1.25, .95, x, .78, 0, .03); [k.box('shutG', .02 if 0 else 1.1, .03, .02, x, .35 + j * .11, .48, .004) for j in range(8)]; k.cyl('black', .40, .40, .06, x, 1.42, 0, seg=24); k.torus('steelD', .41, .025, x, 1.45, 0, 26, 6, rx=PI / 2); [k.rod('steelD', (x - .4 * math.cos(a), 1.47, -.4 * math.sin(a)), (x + .4 * math.cos(a), 1.47, .4 * math.sin(a)), .009, 4) for a in (0, .8, 1.57, 2.36)]
        [k.box('steelD', .1, .16, .1, x + a, .08, b_, .01) for a in (-.5, .5) for b_ in (-.38, .38)]
    k.tube('alu', [(1.4, .5, 0), (1.9, .45, .1), (2.1, .2, .1), (2.9, .16, .1)], .07, m=8, sub=4)
    k = Prop('parapet', lo=1); k.box('plaster', 3.0, .95, .20, 0, .47, 0, .012); k.box('concL', 3.04, .07, .32, 0, .97, 0, .012)
def shopfront(name, W, aw):
    k = Face(name, lo=.4, ao=1.1); b = k.box; n = 5 if W < 7 else 7; dw = 1.05; xs = np.linspace(-W / 2, W / 2, n + 1)
    b('stone', W + .3, .42, .20, 0, .21, .06, .015); 
    for i in range(n): x = (xs[i] + xs[i + 1]) / 2; b('frameD', W / n - .14, .26, .03, x, .22, .17, .01)
    for x in xs: b('frameD', .09, 2.72, .15, x, 1.78, .06, .01); b('brass', .012, 2.6, .012, x, 1.78, .138, .002)
    b('frameD', W + .1, .10, .17, 0, .47, .06, .01); b('frameD', W + .1, .12, .18, 0, 3.12, .06, .01); b('frameD', W + .1, .05, .12, 0, 2.46, .05, .008)
    d = xs[n // 2] + W / n / 2  # door
    for q in (1, -1): b('frameD', .08, 2.42, .07, d + q * (W / n / 2 - .09), 1.24, .16, .01); 
    b('frameD', W / n - .1, .14, .07, d, .13, .16, .01); b('frameD', W / n - .1, .10, .07, d, 2.42, .16, .01); k.rod('brass', (d + W / n / 2 - .20, .85, .24), (d + W / n / 2 - .20, 1.55, .24), .016, 8); b('stone', W / n, .06, .5, d, .03, .42, .012); b('seat', W / n - .2, .02, .5, d, .07, .5, .005)
    # sign box, cornice, spot arms
    b('black', W * .80, .90, .20, 0, 3.86, .13, .03); b('brass', W * .80 + .03, .02, .215, 0, 4.30, .13, .004); b('brass', W * .80 + .03, .02, .215, 0, 3.42, .13, .004); b('concL', W + .9, .16, .36, 0, 4.52, .16, .02); b('concL', W + .8, .08, .26, 0, 4.40, .12, .015)
    for i in range(3 if W < 7 else 4): x = (i - (1 if W < 7 else 1.5)) * W * .24; k.tube('frameD', [(x, 4.36, .22), (x, 4.52, .5), (x, 4.50, .70)], .014, m=6, sub=4); k.lathe('frameD', [(.02, .10), (.05, .08), (.075, 0)], 12, (x, 4.40, .74), (.35, 0, 0), cap=False); k.lathe('warm', [(0, .02), (.065, .01)], 12, (x, 4.40, .74), (.35, 0, 0), cap=False)
    for q in (1, -1): b('stone', .34, 4.30, .30, q * (W / 2 + .26), 2.15, .10, .02); b('concL', .42, .16, .36, q * (W / 2 + .26), 4.25, .12, .02); b('concL', .42, .30, .36, q * (W / 2 + .26), .15, .12, .02); b('frameD', .14, .30, .12, q * (W / 2 + .26), 2.75, .30, .02); b('warm', .10, .22, .13, q * (W / 2 + .26), 2.75, .305, .01)
    if aw is not None:  # scalloped striped awning
        n2 = int(W / .32); y0, y1, z0, z1 = 3.34, 2.80, .24, 1.55
        for i in range(n2):
            a, c = -W / 2 + W * i / n2, -W / 2 + W * (i + 1) / n2; m = aw if i % 2 else 'awnW'; sag = lambda t: -.05 * math.sin(PI * t); T = [0, .33, .66, 1]; V = [(x, y0 + (y1 - y0) * t + sag(t), z0 + (z1 - z0) * t) for t in T for x in (a, c)]; k.put(m, V + [(v[0], v[1] - .012, v[2]) for v in V], [(2 * j, 2 * j + 1, 2 * j + 3, 2 * j + 2) for j in range(3)] + [(8 + 2 * j, 8 + 2 * j + 2, 8 + 2 * j + 3, 8 + 2 * j + 1) for j in range(3)])
            mx_ = (a + c) / 2; S_ = [(c, y1, z1 + .005), (a, y1, z1 + .005), (a, y1 - .16, z1 + .02), (mx_ - (c - a) * .25, y1 - .215, z1 + .02), (mx_ + (c - a) * .25, y1 - .215, z1 + .02), (c, y1 - .16, z1 + .02)]; k.put(m, S_ + [(v[0], v[1], v[2] - .01) for v in S_], [(0, 1, 2, 3, 4, 5), (11, 10, 9, 8, 7, 6)])
        k.rod('frameD', (-W / 2, y1 - .01, z1 - .02), (W / 2, y1 - .01, z1 - .02), .02, 7); [k.rod('frameD', (q * W / 2 * .99, 2.55, .15), (q * W / 2 * .99, y1, z1 - .03), .014, 6) for q in (1, -1)]
    else:  # steel canopy with downlights
        b('frameD', W + .2, .10, 1.45, 0, 3.32, .80, .02); b('steel', W + .22, .16, .05, 0, 3.30, 1.54, .01); [k.rod('steelD', (x, 4.34, .25), (x, 3.38, 1.35), .014, 6) for x in (-W * .4, 0, W * .4)]; [k.lathe('warm', [(0, 0), (.05, .004), (.06, .02)], 12, (x, 3.255, .9), cap=False) for x in np.linspace(-W * .4, W * .4, 5)]
def street():
    k = Prop('lamp', lo=.5); X = -1; k.lathe('steelD', [(.20, 0), (.20, .05), (.13, .10), (.12, .55), (.105, .62), (.085, .66)], 16, (0, 0, 0)); k.rod('steelD', (0, .6, 0), (0, 5.7, 0), .075, 12, .048); k.torus('steel', .10, .018, 0, .64, 0, 18, 6, rx=PI / 2); k.torus('steel', .066, .014, 0, 4.4, 0, 16, 6, rx=PI / 2)
    k.tube('steelD', [(0, 5.65, 0), (X * .06, 6.08, 0), (X * .42, 6.36, 0), (X * 1.05, 6.36, 0)], .042, m=9, sub=6); k.solid('steelD', lambda x, y, z: smax(ell(x, y, z, (X * 1.36, 6.32, 0), (.46, .085, .17)), 6.285 - y, .01), (-1.9, 6.24, -.2), (-.85, 6.44, .2), .016, .3); k.box('lampW', .62, .02, .20, X * 1.36, 6.275, 0, .006); k.tube('steelD', [(0, 5.0, 0), (X * .30, 5.35, 0), (X * .55, 6.05, 0), (X * .62, 6.36, 0)], .016, m=6, sub=5); k.box('steelD', .16, .30, .02, 0, 1.0, .078, .01); k.ball('steelD', 0, 5.74, 0, .06, .09, .06, 10)
    k = Prop('signal', lo=.45)  # post at x = 0, arm over the road towards +x, 5.6 m; lamps both ways
    k.lathe('steelD', [(.22, 0), (.22, .06), (.13, .12), (.11, .7), (.10, .75)], 16); k.rod('steelD', (0, .7, 0), (0, 5.75, 0), .092, 12, .075); k.tube('steelD', [(0, 5.6, 0), (.5, 5.93, 0), (1.6, 6.02, 0), (3.6, 6.03, 0), (5.7, 6.0, 0)], .06, m=10, sub=5); k.box('trim', .34, .44, .24, 0, 1.25, .12, .03)
    def head(x, y, z, s=1.):
        with k.at((x, y, z)):
            k.box('black', .86 * s, 1.70 * s, .04, 0, 0, 0, .10 * s); k.box('alu', .80 * s, 1.64 * s, .032, 0, 0, 0, .08); k.box('trim', .46 * s, 1.42 * s, .30, 0, 0, 0, .06)
            for f in (1, -1):
                for j in range(3):
                    with k.at((0, (.45 - .45 * j) * s, f * .15), (0, 0 if f > 0 else PI, 0)):
                        k.torus('black', .165 * s, .016, 0, 0, .005, 22, 6); k.lathe(('sigR', 'sigA', 'sigG')[j], [(0, .035), (.10 * s, .024), (.155 * s, 0)], 20, (0, 0, 0), (PI / 2, 0, 0), cap=False); n = 12; V = [(.172 * s * math.cos(t), .172 * s * math.sin(t), zz) for t in np.linspace(-.5, PI + .5, n) for zz in (0, .24 * (.55 + .45 * max(0, math.sin(t))))]; k.put('black', V, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n - 1)], smooth=3)
    head(5.6, 5.2, 0); k.box('steelD', .06, .3, .06, 5.6, 6.0, 0, .01); head(.40, 3.2, 0, .62); k.box('steelD', .3, .05, .05, .16, 3.4, 0, .008); k.box('trim', .22, .30, .14, 0, 2.5, .15, .03); k.ball('walk', 0, 2.5, .225, .05, .08, .015, 8)
    k = Prop('bench', lo=.5)  # front +z
    for i in range(5): k.box('wood', 1.85, .035, .075, 0, .45, -.17 + i * .087, .010)
    for i in range(4): k.box('wood', 1.85, .075, .032, 0, .56 + i * .095, -.235 - i * .028, .010)
    for q in (1, -1): k.tube('steelD', [(q * .74, 0, .20), (q * .74, .25, .17), (q * .74, .425, .20), (q * .74, .425, -.16), (q * .74, .55, -.215), (q * .74, .92, -.325)], .020, m=7, sub=5); k.tube('steelD', [(q * .74, .425, -.10), (q * .74, .2, -.16), (q * .74, 0, -.25)], .020, m=7, sub=4); k.tube('steelD', [(q * .86, .45, .18), (q * .86, .66, .19), (q * .86, .67, -.10), (q * .86, .64, -.25)], .016, m=6, sub=4)
    k = Prop('bin', lo=.5); k.lathe('greenM', [(.21, .08), (.24, .12), (.26, .80), (.245, .84)], 20); [k.box('steelD', .018, .66, .012, .262 * math.sin(a), .46, .262 * math.cos(a), .003, ry=a) for a in np.linspace(0, 2 * PI, 14, False)]; k.torus('steelD', .262, .014, 0, .84, 0, 24, 6, rx=PI / 2); k.lathe('steelD', [(.28, .98), (.27, 1.01), (.15, 1.07), (0, 1.09)], 20, cap=False); [k.rod('steelD', (.24 * math.sin(a), .82, .24 * math.cos(a)), (.24 * math.sin(a), 1.0, .24 * math.cos(a)), .01, 5) for a in (.8, 2.4, 3.9, 5.5)]; k.cyl('steelD', .10, .10, .08, 0, .04, 0, seg=14); k.cyl('black', .235, .235, .01, 0, .80, 0, seg=18, bev=0)
    k = Prop('bottles', lo=.35)  # wire cage for plastic bottles
    W, H, D_ = 1.5, 1.45, .95
    for x in (-1, 1):
        for z in (-1, 1): k.box('steelD', .05, H, .05, x * W / 2, H / 2 + .08, z * D_ / 2, .006)
    for y in (.10, H + .06): [k.box('steelD', W, .045, .045, 0, y, z * D_ / 2, .006) for z in (-1, 1)]; [k.box('steelD', .045, .045, D_, x * W / 2, y, 0, .006) for x in (-1, 1)]
    for z in (-1, 1): [k.rod('mesh', (-W / 2 + i * W / 16, .1, z * D_ / 2), (-W / 2 + i * W / 16, H + .06, z * D_ / 2), .005, 3) for i in range(1, 16)]; [k.rod('mesh', (-W / 2, .1 + i * .15, z * D_ / 2), (W / 2, .1 + i * .15, z * D_ / 2), .005, 3) for i in range(1, 10)]
    for x in (-1, 1): [k.rod('mesh', (x * W / 2, .1, -D_ / 2 + i * D_ / 10), (x * W / 2, H + .06, -D_ / 2 + i * D_ / 10), .005, 3) for i in range(1, 10)]
    k.box('blueB', W * .7, .34, .02, 0, 1.08, D_ / 2 + .03, .01); k.box('cl1', W * .5, .05, .006, 0, 1.12, D_ / 2 + .043, .002); k.box('cl1', W * .36, .04, .006, 0, 1.03, D_ / 2 + .043, .002); g = np.random.default_rng(3)
    for i in range(64): x, y, z = g.uniform(-.64, .64), .16 + .72 * g.random() ** 1.3, g.uniform(-.38, .38); r_ = tuple(g.uniform(-1.6, 1.6, 3)); k.lathe(['pet', 'pet', 'cl1', 'greenL', 'pet'][i % 5], [(.035, -.12), (.042, -.10), (.042, .05), (.014, .11), (.014, .135)], 7, (x, y, z), r_); k.cyl(['cl2', 'cl3', 'cl1'][i % 3], .016, .016, .02, x, y, z, seg=6, bev=0) if 0 else None
    k = Prop('hydrant', lo=.5); k.lathe('red', [(.16, 0), (.16, .04), (.10, .06), (.095, .50), (.12, .52), (.12, .57), (.10, .60), (.07, .67), (.03, .70), (.03, .74), (0, .75)], 18, cap=False); [k.cyl('red', .055, .055, .14, q * .13, .42, 0, rz=PI / 2, seg=12) for q in (1, -1)]; [k.cyl('alu', .062, .062, .03, q * .205, .42, 0, rz=PI / 2, seg=8) for q in (1, -1)]
    k = Prop('bollard', lo=.6); k.lathe('steelD', [(.085, 0), (.085, .03), (.06, .06), (.055, .74), (.07, .76), (.07, .80), (.045, .86), (0, .88)], 14, cap=False); k.cyl('refl', .058, .058, .05, 0, .64, 0, seg=14, bev=0)
    k = Prop('planter', lo=.35); k.box('concL', 1.5, .50, .62, 0, .25, 0, .04); k.box('soil', 1.38, .02, .50, 0, .50, 0, .005); k.box('conc', 1.52, .05, .64, 0, .06, 0, .01); [leafy(k, ['green', 'greenL', 'greenD'], -.5 + i * .25, .56 + .06 * (i % 2), .04 * (-1) ** i, .28, 70, i + 80) for i in range(5)]; [leafy(k, [['flP', 'flR', 'cl4'][i % 3]], -.5 + i * .25, .70, .05, .26, 14, i + 95) for i in range(5)]
    k = Prop('cabinet', lo=.6); k.box('acW', .95, 1.15, .42, 0, .68, 0, .03); k.box('conc', 1.0, .12, .46, 0, .06, 0, .01); k.box('gap', .01, 1.0, .006, 0, .68, .212, .001); [k.box('steelD', .03, .14, .02, q * .06, .72, .22, .006) for q in (1, -1)]; [k.box('shutG', .30, .014, .01, q * .24, 1.0 + i * .03, .214, .002) for q in (1, -1) for i in range(5)]; k.ext([(-.09, 0), (.09, 0), (0, .16)], 'hazard', .004, .213, .001, p=(.24, .55, 0)); k.box('concL', 1.0, .05, .47, 0, 1.27, 0, .015)
    k = Prop('busstop', lo=.4, sub=.6)  # shelter, open side +z, 4 m long
    for x in (-1.9, 1.9): k.box('frameD', .09, 2.55, .09, x, 1.27, -.62, .012); k.box('frameD', .08, .08, 1.5, x, 2.52, .05, .012)
    k.box('frameD', 4.2, .10, 1.62, 0, 2.60, .08, .03); k.box('cool', 3.6, .02, .10, 0, 2.54, .10, .004); k.box('bglass', 2.7, 1.8, .012, -.50, 1.30, -.64, .002); [k.box('frameD', 2.75, .04, .04, -.50, y, -.64, .006) for y in (.40, 2.2)]; k.box('bglass', .012, 1.8, .9, -1.9, 1.30, -.15, .002)
    k.box('frameD', 1.15, 1.95, .16, 1.32, 1.28, -.60, .03); k.box('poster', 1.02, 1.80, .012, 1.32, 1.28, -.512, .003); k.box('posterB', 1.02, .62, .013, 1.32, .72, -.511, .003); k.lathe('posterC', [(0, 0), (.30, 0)], 24, (1.32, 1.62, -.504), (PI / 2, 0, 0), cap=False); k.box('wood', 2.3, .05, .36, -.55, .46, -.36, .012); [k.box('frameD', .06, .44, .30, x, .22, -.36, .01) for x in (-1.5, .4)]
    k.rod('steelD', (-2.35, 0, .5), (-2.35, 3.0, .5), .035, 8); k.box('hazard', .52, .60, .03, -2.35, 2.75, .5, .02); k.box('black', .34, .22, .034, -2.35, 2.82, .5, .03); k.box('hazard', .28, .08, .038, -2.35, 2.86, .5, .008)
    k = Prop('cafe', lo=.4)  # table, two chairs, parasol
    k.cyl('concL', .36, .36, .03, 0, .74, 0, seg=26); k.rod('frameD', (0, .02, 0), (0, .73, 0), .025, 8); k.cyl('frameD', .24, .22, .03, 0, .015, 0, seg=20); chair(k, .72, .05, -PI / 2, 'wood'); chair(k, -.72, -.05, PI / 2, 'wood'); k.rod('alu', (0, .7, 0), (0, 2.55, 0), .022, 8); n = 16; R = 1.25
    for i in range(n):
        a, b_ = 2 * PI * i / n, 2 * PI * (i + 1) / n; m = 'awnA' if i % 4 < 2 else 'awnW'; f = lambda t, r, y: (r * math.sin(t), y, r * math.cos(t)); sg = .985 if i % 2 else 1; V = [(0, 2.62, 0), f(a, R * .5, 2.46), f(b_, R * .5, 2.46), f(a, R, 2.18), f(b_, R, 2.18), f(a, R * 1.0, 2.04), f(b_, R * 1.0, 2.04)]; k.put(m, V, [(0, 1, 2), (1, 3, 4, 2), (3, 5, 6, 4)]); k.put(m, [(v[0], v[1] - .01, v[2]) for v in V], [(0, 2, 1), (1, 2, 4, 3), (3, 4, 6, 5)])
    k.ball('frameD', 0, 2.65, 0, .03, .05, .03, 8); k.lathe('cream', [(.03, 0), (.045, .06), (.04, .06)], 10, (.14, .755, .08)); k.lathe('cream', [(.03, 0), (.045, .06), (.04, .06)], 10, (-.12, .755, -.1)); k.cyl('cl1', .07, .06, .008, .14, .757, .08, seg=14, bev=0)
    k = Prop('kiosk', lo=.25)  # boulevard kiosk
    k.lathe('greenM', [(1.5, 0), (1.5, .25), (1.42, .30), (1.42, .98), (1.5, 1.0)], 8, (0, 0, 0), (0, PI / 8, 0), cap=False, smooth=.4); k.lathe('wood', [(1.72, 1.0), (1.74, 1.05), (1.3, 1.06)], 8, (0, 0, 0), (0, PI / 8, 0), cap=False, smooth=.4); k.lathe('warmD', [(1.2, 1.05), (1.2, 2.3)], 8, (0, 0, 0), (0, PI / 8, 0), cap=False, smooth=.4)
    for i in range(8): a = PI / 8 + i * PI / 4; k.rod('greenM', (1.42 * math.sin(a), 1.0, 1.42 * math.cos(a)), (1.42 * math.sin(a), 2.4, 1.42 * math.cos(a)), .05, 8)
    k.lathe('greenM', [(2.05, 2.36), (2.08, 2.42), (1.95, 2.50), (.9, 2.98), (.55, 3.2), (.12, 3.32), (.05, 3.6), (0, 3.62)], 8, (0, 0, 0), (0, PI / 8, 0), cap=False, smooth=.4); k.lathe('cream', [(2.05, 2.37), (1.3, 2.40)], 8, (0, 0, 0), (0, PI / 8, 0), cap=False, smooth=.4); g = np.random.default_rng(8)
    for i in range(8):
        a = i * PI / 4; 
        with k.at((0, 0, 0), (0, a, 0)): [k.box(['cl2', 'cl3', 'cl4', 'greenL', 'flP', 'pet'][g.integers(6)], .11, .20, .08, -.36 + j * .145, 1.18 + r * .32, 1.14 - .02 * r, .02) for j in range(6) for r in range(3)]; k.box('woodD', .9, .02, .14, 0, 1.38, 1.14, .003); k.box('woodD', .9, .02, .14, 0, 1.70, 1.14, .003); k.box('warm', .5, .03, .05, 0, 2.30, 1.30, .01)
mat('lampW', 0xffd39a, .5, 0, 14); mat('sigR', 0xff2a18, .3, 0, 8); mat('sigA', 0x3a2c12, .25); mat('sigG', 0x103318, .25); mat('walk', 0xff3322, .3, 0, 5); mat('greenM', 0x1f5a42, .45, .2); mat('poster', 0x2a7bd6, .3, 0, .55); mat('posterB', 0xf4a92c, .3, 0, .6); mat('posterC', 0xfff1d0, .3, 0, .7); mat('warmD', 0xffb466, .5, 0, .8)
def build():
    windows()
    for i, (n, kd) in enumerate((('balcA', 0), ('balcB', 1), ('balcC', 2), ('balcD', 0), ('balcE', 1), ('balcF', 2))): balcony(n, kd, seed=i + 1)
    office(); roof(); shopfront('shopA', 6, 'awnA'); shopfront('shopB', 6, None); shopfront('shopC', 6, 'awnB'); shopfront('shopL', 8.4, 'awnA'); shopfront('shopM', 8.4, None); shopfront('shopN', 8.4, 'awnB'); street()
