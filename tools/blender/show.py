"""Fight night, rally stage and road blocks."""
from core import *
import mats
from core import mat
from city import slats
mat('padB', 0x1c5fe0, .42, .0); mat('padR', 0xd8301f, .42, .0); mat('padW', 0xeef0f5, .5); mat('ropeB', 0x1c5fe0, .5); mat('ropeW', 0xf0f3fa, .5); mat('ropeR', 0xe03a2a, .5); mat('skirt', 0x10204c, .75); mat('gold', 0xd9a02c, .35, .6); mat('case', 0x101218, .55, .1); mat('grill', 0x1c1f27, .7, .3); mat('lensW', 0xfff0d6, .2, 0, 12); mat('lensB', 0x5aa0ff, .2, 0, 12); mat('ledB', 0x3f8dff, .4, 0, 7); mat('glB', 0x1a6fe8, .22, .05); mat('glR', 0xe02a2c, .22, .05); mat('lace', 0xf2f4fa, .6); mat('cone', 0xffa31a, .3, 0, 7); mat('stripe', 0xff4b1c, .4, 0, .7); mat('rampB', 0x35507c, .45, .35); mat('arrow', 0xffc81f, .4, 0, 3.5); mat('edgeO', 0xff6a1f, .4, 0, 4); mat('rubberM', 0x15171d, .9); mat('podium', 0x1d3a6e, .3, .15); mat('silver', 0xb9c1d0, .28, .95); mat('red2', 0xc8322c, .5); mat('concJ', 0xb4b4bc, .8)
def ringpost(name, c, sg):  # corner at the origin; the ring lies towards -x*sg and -z
    k = Prop(name, lo=.4, ao=.8, ground=False); k.cyl('silver', .085, .085, 2.95, 0, .32, 0, seg=22); k.lathe('silver', [(.105, 0), (.105, .03), (.07, .07), (0, .085)], 20, (0, 1.79, 0), cap=False)
    pad = Prop.solid; d = (-sg * .7071, -.7071); cx, cz = -sg * .125, -.125
    def f(x, y, z):  # rounded corner cushion, turned 45 degrees, softly creased
        u = (x - cx) * d[1] * -1 + (z - cz) * d[0]; v = (x - cx) * d[0] + (z - cz) * d[1]; q = box(u, y, v, (0, .94, .0), (.17, .70, .085), .06); return q - .010 * np.exp(-(u / .10) ** 2) * (1 - .55 * np.exp(-(np.minimum(np.minimum(np.abs(y - .55), np.abs(y - .94)), np.abs(y - 1.33)) / .02) ** 2))
    k.solid(c, f, (-.35, .2, -.35), (.35, 1.7, .35), .014, .3)
    for y in (.72, 1.16): 
        with k.at((cx, y, cz), (0, math.atan2(d[0], d[1]), 0)): k.box('padW', .345, .05, .188, 0, 0, 0, .02)
    for j in range(3):
        y = .48 + j * .46
        for ax in ((-sg, 0), (0, -1)): a = (ax[0] * .08, y, ax[1] * .08); b = (ax[0] * .34, y, ax[1] * .34); k.rod('silver', a, b, .020, 10); k.rod('steel', (ax[0] * .15, y, ax[1] * .15), (ax[0] * .27, y, ax[1] * .27), .034, 10); k.torus('silver', .03, .010, ax[0] * .10, y, ax[1] * .10, 14, 6, rx=0 if ax[0] else 0, ry=0 if ax[0] else PI / 2)
    k.box('case', .26, .12, .26, 0, -1.06, 0, .02)
def rope(name, m, L_):  # along +x from 0, with sleeves
    k = Prop(name, lo=1, ground=False); n = 24; k.sweep(m, [(L_ * i / n, -.012 * math.sin(PI * i / n), 0) for i in range(n + 1)], [(.034 * math.cos(t), .034 * math.sin(t)) for t in np.linspace(0, 2 * PI, 9)[:-1]]); [k.cyl('case', .038, .038, .10, L_ * (i + 1) / 5, -.011, 0, rz=PI / 2, seg=9) for i in range(4)]
def arena():
    ringpost('postB', 'padB', 1); ringpost('postR', 'padR', -1); rope('ropeB', 'ropeB', 9.3); rope('ropeW', 'ropeW', 9.3); rope('ropeR', 'ropeR', 9.3)
    k = Prop('ropetie', lo=1, ground=False); k.box('padW', .045, 1.02, .016, 0, .94, .036, .006); k.box('padW', .045, 1.02, .016, 0, .94, -.036, .006); [k.box('padW', .05, .03, .09, 0, y, 0, .008) for y in (.44, .94, 1.44)]
    k = Prop('apron', lo=.5)  # back edge of the ring, 10.9 m, faces +z seen from the crowd, -z from the player; top at y = 0
    k.box('silver', 10.95, .06, .06, 0, -.03, .0, .012); k.box('ledB', 10.9, .035, .03, 0, -.09, .02, .006)
    for i in range(28): x = -5.27 + i * .39; k.sweep(['skirt', 'red2'][(i // 2) % 2] if 0 else 'skirt', [(x, -.12, .02), (x + .02 * math.sin(i), -.6, .045), (x, -1.1, .05)], [(.0, -.20), (.028, -.10), (.0, 0), (.028, .10), (0, .20), (-.012, 0)], up=(0, 0, 1), smooth=.6)
    k = Prop('stool', lo=.5); k.cyl('padR', .19, .19, .06, 0, .50, 0, seg=22); k.cyl('silver', .20, .20, .02, 0, .465, 0, seg=22); [k.rod('silver', (.12 * math.sin(a), .46, .12 * math.cos(a)), (.21 * math.sin(a), 0, .21 * math.cos(a)), .012, 6) for a in (.8, 2.4, 3.9, 5.5)]; k.torus('silver', .175, .009, 0, .20, 0, 22, 5, rx=PI / 2)
    k = Prop('steps', lo=.6); [k.box('case', 1.1, .06, .30, 0, .22 * (i + 1), -.30 * i, .015) or k.box('ledB', 1.0, .012, .01, 0, .22 * (i + 1), -.30 * i + .152, .003) for i in range(4)]; [k.box('steelD', .05, .10 + .22 * 3.4, .05, q * .5, .40, -.8, .008) for q in (1, -1)]; [k.rod('steelD', (q * .52, .05, .12), (q * .52, .88, -.95), .03, 6) for q in (1, -1)]
    k = Prop('camera', lo=.45)  # broadcast camera on a tripod, looks to +z
    [k.rod('steelD', (0, 1.0, 0), (.50 * math.sin(a), 0, .50 * math.cos(a)), .024, 7) for a in (0, 2.1, 4.2)]; k.cyl('case', .09, .07, .16, 0, 1.06, 0, seg=14); k.box('case', .20, .26, .52, 0, 1.30, -.02, .03); k.lathe('case', [(.08, 0), (.085, .22), (.115, .26), (.115, .40)], 18, (0, 1.32, .22), (PI / 2, 0, 0)); k.lathe('lens', [(0, .012), (.10, 0)], 18, (0, 1.32, .615), (PI / 2, 0, 0), cap=False); k.box('trim', .10, .10, .16, .08, 1.50, -.14, .015); k.box('tailL2', .02, .02, .02, 0, 1.45, .2, .004); k.rod('steelD', (-.10, 1.15, -.1), (-.22, 1.0, -.62), .012, 6)
    k = Prop('gloveB', lo=.5, ground=False, ao=.3); glove(k, 'glB'); k = Prop('gloveR', lo=.5, ground=False, ao=.3); glove(k, 'glR')
mat('tailL2', 0xff2012, .3, 0, 9)
def glove(k, m):  # hand origin, knuckles to +z, thumb to +x
    f = lambda x, y, z: smin(smin(smin(ell(x, y, z, (0, .004, .035), (.080, .084, .105)), ell(x, y, z, (0, -.026, .010), (.072, .058, .085)), .03), cap(x, y, z, (0, 0, -.03), (0, 0, -.10), .058, .060), .035), smin(cap(x, y, z, (.062, .012, -.035), (.078, -.002, .055), .034, .029), 9., .01), .010) + .0035 * np.exp(-((y - .012 - .25 * x * x) / .006) ** 2) * (z > .02)
    k.solid(m, f, (-.12, -.12, -.13), (.13, .12, .17), .0065, .22); k.lathe('lace', [(.062, -.165), (.066, -.16), (.067, -.095), (.063, -.088)], 24, (0, 0, 0), (PI / 2, 0, 0), cap=True); k.lathe(m, [(.0675, -.140), (.0695, -.137), (.0695, -.119), (.0675, -.116)], 24, (0, 0, 0), (PI / 2, 0, 0), cap=False)
def stage():
    k = Prop('mover', lo=.45, ground=False, ao=.4)  # moving head hanging from y = 0, beam towards -y, +z
    k.box('case', .30, .10, .26, 0, -.07, 0, .02); k.rod('silver', (0, .05, 0), (0, -.02, 0), .03, 8)
    for q in (1, -1): k.box('case', .05, .26, .12, q * .155, -.24, 0, .02)
    with k.at((0, -.33, 0), (-.45, 0, 0)): k.lathe('case', [(.0, .15), (.09, .14), (.125, .06), (.125, -.10), (.135, -.12), (.135, -.17)], 20); [k.torus('grill', .127, .006, 0, .05 - i * .03, 0, 22, 4, rx=PI / 2) for i in range(4)]; k.lathe('lensW', [(0, -.155), (.115, -.165)], 20, cap=False)
    k = Prop('moverB', lo=.45, ground=False, ao=.4); k.box('case', .30, .10, .26, 0, -.07, 0, .02); k.rod('silver', (0, .05, 0), (0, -.02, 0), .03, 8)
    for q in (1, -1): k.box('case', .05, .26, .12, q * .155, -.24, 0, .02)
    with k.at((0, -.33, 0), (-.45, 0, 0)): k.lathe('case', [(.0, .15), (.09, .14), (.125, .06), (.125, -.10), (.135, -.12), (.135, -.17)], 20); [k.torus('grill', .127, .006, 0, .05 - i * .03, 0, 22, 4, rx=PI / 2) for i in range(4)]; k.lathe('lensB', [(0, -.155), (.115, -.165)], 20, cap=False)
    k = Prop('array', lo=.25, ground=False, ao=.6)  # line array: hangs from y = 0, sound towards +z
    y, a = -.12, 0.; z = 0.; k.box('steelD', .84, .07, .50, 0, -.02, -.05, .015); k.rod('silver', (0, .5, -.05), (0, 0, -.05), .02, 6)
    for j in range(9):
        a = .012 * j * j * .55; y -= .19 * math.cos(a); z -= .19 * math.sin(a) * 0 + .012 * j * .6
        with k.at((0, y, z), (a, 0, 0)):
            k.ext([(-.45, -.17), (.45, -.17), (.45, .17), (-.45, .17)], 'case', .50, -.30, .012); k.box('grill', .84, .30, .02, 0, 0, .205, .006); k.box('case', .10, .30, .035, 0, 0, .21, .008); [k.box('silver', .012, .20, .06, q * .457, 0, .10, .003) for q in (1, -1)]; [k.box('grill', .30, .008, .012, q * .24, -.09 + i * .06, .217, .002) for q in (1, -1) for i in range(4)]
        y -= .19 * math.cos(a)
    k = Prop('sub', lo=.4); k.box('case', 1.0, 1.05, .85, 0, .54, 0, .025); k.box('grill', .92, .95, .02, 0, .54, .425, .006); k.torus('steelD', .39, .03, 0, .54, .43, 32, 6); k.lathe('rubberM', [(.36, .0), (.33, -.03), (.15, -.09), (.13, -.06), (0, -.045)], 26, (0, .54, .435), (PI / 2, 0, 0), cap=False); [k.box('steelD', .07, .07, .07, q * .47, y, .40, .012) for q in (1, -1) for y in (.05, 1.03)]
    k = Prop('wedge', lo=.5); k.ext([(-.28, 0), (.26, 0), (.26, .10), (-.05, .40), (-.28, .40)], 'case', .62, -.31, .015, r=(0, -PI / 2, 0)); k.box('grill', .56, .40, .012, 0, .255, .115, .004, rx=-.78)
    k = Prop('podium', lo=.5, sub=.4); k.solid('podium', lambda x, y, z: smax(box(x, y, z, (0, .52, 0), (.34 - .10 * np.sin(np.clip(y, 0, 1.05) / 1.05 * PI), .52, .19), .03), -9, .01), (-.4, -.02, -.25), (.4, 1.08, .25), .014, .12); k.box('silver', .02, .9, .01, .0, .5, .192, .003); k.box('silver', .62, .05, .46, 0, .03, 0, .015); k.box('silver', .86, .035, .52, 0, 1.085, -.02, .012, rx=-.26); k.box('ledB', .50, .012, .01, 0, .95, .20, .003)
    for q in (1, -1): k.tube('case', [(q * .20, 1.09, .12), (q * .19, 1.30, .10), (q * .07, 1.44, -.02)], .009, m=6, sub=5); k.lathe('case', [(0, .035), (.022, .028), (.026, 0), (.018, -.03), (.010, -.05)], 12, (q * .055, 1.455, -.035), (-1.15, 0, 0), cap=False)
def blocks():
    k = Prop('barrier', lo=.4)  # 7.4 m road block, stripes face -z towards the player
    for s_ in (-1, 1):
        X = s_ * 1.87; k.tube('silver', [(X - 1.75, .22, 0), (X - 1.75, 1.0, 0), (X - 1.65, 1.10, 0), (X + 1.65, 1.10, 0), (X + 1.75, 1.0, 0), (X + 1.75, .22, 0)], .024, m=8, sub=3); k.rod('silver', (X - 1.75, .22, 0), (X + 1.75, .22, 0), .020, 8); [k.rod('silver', (X - 1.6 + i * .16, .22, 0), (X - 1.6 + i * .16, 1.10, 0), .008, 5) for i in range(21)]
        for u in (-1.35, 1.35): k.tube('silver', [(X + u, .22, 0), (X + u, .10, .08), (X + u, .025, .34)], .018, m=6, sub=3); k.tube('silver', [(X + u, .22, 0), (X + u, .10, -.08), (X + u, .025, -.34)], .018, m=6, sub=3); [k.box('rubberM', .07, .03, .10, X + u, .015, z, .008) for z in (.34, -.34)]
    k.box('silver', .10, .06, .06, 0, .9, 0, .01); k.box('white', 7.42, .37, .035, 0, .86, -.05, .012); k.box('steelD', 7.46, .03, .05, 0, 1.052, -.05, .008); k.box('steelD', 7.46, .03, .05, 0, .668, -.05, .008)
    for i in range(12): x = -3.35 + i * .61; w = .16; k.put('stripe', [(x - w / 2 - .11, .685, -.0695), (x + w / 2 - .11, .685, -.0695), (x + w / 2 + .11, 1.035, -.0695), (x - w / 2 + .11, 1.035, -.0695)], [(3, 2, 1, 0)])
    for x in (-3.3, 0, 3.3): k.box('case', .16, .10, .14, x, 1.12, -.02, .02); k.lathe('cone', [(.075, 0), (.08, .05), (.06, .11), (0, .13)], 14, (x, 1.17, -.02), cap=False); k.torus('case', .078, .010, x, 1.18, -.02, 16, 5, rx=PI / 2); k.box('steelD', .20, .05, .12, x, .56, -.05, .01) if 0 else None
    for x in (-3.0, 3.0): k.lathe('stripe2', [(.19, .03), (.15, .05), (.025, .62), (0, .625)], 18, (x * 1.32, 0, -.35), cap=False); k.box('rubberM', .40, .035, .40, x * 1.32, .018, -.35, .02); k.lathe('white', [(.115, .20), (.085, .34)], 18, (x * 1.32, .003, -.351), cap=False)
    k = Prop('ramp', lo=.5, sub=.5)  # stunt ramp: foot at z = -4, 1.16 m lip at z = 0
    H_, W, L_ = 1.16, 4.9, 4.0; V = [(x, y, z) for x in (-W / 2, W / 2) for y, z in ((.015, -L_), (H_, 0), (H_ - .10, 0), (.0, -L_ + .25))]; k.put('rampB', V, [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (0, 3, 2, 1), (4, 5, 6, 7), (0, 4, 7, 3)])
    n = np.array((0, L_, -H_)) / math.hypot(L_, H_)
    P_ = lambda x, t, h=0.: tuple(np.array((x, .015 + (H_ - .015) * t, -L_ + L_ * t)) + n * h)
    for i in range(22): t = .04 + i * .044; k.rod('steel', P_(-2.2, t, .004), P_(2.2, t, .004), .009, 4)
    for i in range(4):
        t = .12 + i * .22
        for q in (1, -1): k.put('arrow', [P_(q * 1.5, t, .016), P_(q * 1.5, t + .05, .016), P_(0, t + .17, .016), P_(0, t + .12, .016)], [(0, 1, 2, 3) if q < 0 else (3, 2, 1, 0)])
    for q in (1, -1):
        k.rod('edgeO', P_(q * 2.42, .0, .03), P_(q * 2.42, 1, .03), .035, 8); k.rod('steelD', (q * 2.3, 0, -.06), (q * 2.3, H_ - .06, -.06), .05, 8); k.rod('steelD', (q * 2.3, 0, -2.0), (q * 2.3, .55, -2.0), .045, 8); k.rod('steelD', (q * 2.3, .06, -.1), (q * 2.3, .52, -2.0), .03, 7); k.rod('steelD', (q * 2.3, .04, -2.0), (q * 2.3, H_ - .15, -.1), .03, 7)
    k.rod('steelD', (-2.3, .06, -.06), (2.3, H_ - .1, -.06), .03, 7); k.rod('steelD', (2.3, .06, -.06), (-2.3, H_ - .1, -.06), .03, 7); [k.box('hazard' if i % 2 else 'case', .49, .10, .012, -2.2 + i * .49, H_ - .06, .008, .002) for i in range(10)]
    k = Prop('jersey', lo=1, sub=.6)  # 3 m concrete block
    k.ext([(-.32, 0), (.32, 0), (.32, .09), (.17, .32), (.10, .86), (-.10, .86), (-.17, .32), (-.32, .09)], 'concJ', 2.97, -1.485, .02, r=(0, PI / 2, 0)); [k.box('gap', .34, .07, .10, x, .035, q * .30, .01) for x in (-.8, .8) for q in (1, -1)]; [k.box('stripe', .16, .09, .02, x, .66, q * .135, .006) for x in (0,) for q in (1, -1)]
mat('stripe2', 0xff5a1c, .5, 0, .25)
def build(): arena(); stage(); blocks()
