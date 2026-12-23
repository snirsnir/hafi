from core import *
import mats
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def curve(pts):  # smooth interpolation through (z, y)
    z, y = np.array(pts, float).T; d = np.gradient(y, z)
    def f(q):
        i = np.clip(np.searchsorted(z, q) - 1, 0, len(z) - 2); h = z[i + 1] - z[i]; t = np.clip((q - z[i]) / h, 0, 1); return (2 * t ** 3 - 3 * t ** 2 + 1) * y[i] + (t ** 3 - 2 * t ** 2 + t) * h * d[i] + (-2 * t ** 3 + 3 * t ** 2) * y[i + 1] + (t ** 3 - t ** 2) * h * d[i + 1]
    return f
class Shape:
    """belt: side line under the windows, hood: deck height, a0 a1: windscreen foot and head (z,y), b0 b1: rear window foot and head"""
    def __init__(s, L=2.12, W=.915, wb=1.32, r=.335, hood=None, roof=1.44, a0=(.95, .93), a1=(.18, 1.40), b0=(-1.95, .98), b1=(-1.45, 1.38), pil=.02, sq=0., floor=.21, arch=.045):
        s.__dict__.update(locals()); s.hoodf = curve(hood)
    def low(s, x, y, z):
        w = s.W - .07 * np.abs(z / s.L) ** 5 - .10 * np.clip((y - .60) / .45, 0, 2) ** 2 - .10 * np.clip((.42 - y) / .25, 0, 1.5) ** 2 + .012 * np.exp(-((y - .74) / .022) ** 2) * ss(1.9, 1.2, np.abs(z))
        w = w + s.arch * .7 * sum(np.exp(-((L(z - q * s.wb, y - s.r) - .43) / .055) ** 2) for q in (1, -1)) * (y < .95)
        ax = np.abs(x); endF = s.L - .24 * (ax / s.W) ** 3 - (.20 - .1 * s.sq) * np.clip((y - .56) / .4, 0, 1) ** 1.6 - .10 * np.clip((.36 - y) / .2, 0, 1) ** 2; endB = s.L - .17 * (ax / s.W) ** 3.4 - .10 * np.clip((y - .7) / .4, 0, 1.4) ** 1.7 - .10 * np.clip((.36 - y) / .2, 0, 1) ** 2
        top = s.hoodf(np.asarray(z)) - .055 * (ax / s.W) ** 2.6; return smax(smax(ax - w, np.where(z > 0, z - endF, -z - endB) * .92, .07), smax(y - top, s.floor - y, .05), .055)
    def cab(s, x, y, z):
        ax = np.abs(x); by = .93; t = np.clip((y - by) / (s.roof - by), -.3, 1.2); w = .795 + .05 * s.sq - (.17 - .06 * s.sq) * np.maximum(t, 0) ** 1.25; bow = .10 * (ax / .7) ** 2
        def slope(p0, p1, sg): dz, dy = p1[0] - p0[0], p1[1] - p0[1]; n = math.hypot(dz, dy); nz, ny = abs(dy) / n * sg, abs(dz) / n; return (z + bow * sg - p0[0]) * nz + (y - p0[1]) * ny
        zc = (s.a1[0] + s.b1[0]) / 2; rf = s.roof - .035 * ((z - zc) / 1.0) ** 2 - .05 * (ax / .65) ** 2.6
        return smax(smax(ax - w, y - rf, .07), smax(smax(slope(s.a0, s.a1, 1), slope(s.b0, s.b1, -1), .08), .8 - y, .02), .065)
    def full(s, x, y, z): return smin(s.low(x, y, z), s.cab(x, y, z), .05)
    def shell(s, x, y, z):
        d = s.full(x, y, z); ax = np.abs(x)
        for q in (1, -1): d = smax(d, -smax(L(z - q * s.wb, y - s.r) - (s.r + .055), .60 - ax, .02), .018)
        return smax(d, -s.wins(x, y, z, 0), .010)
    def poly(s, z, y, P):  # convex polygon distance in the side plane
        d = None; n = len(P)
        for i in range(n):
            (a, b), (c, e) = P[i], P[(i + 1) % n]; l = math.hypot(c - a, e - b); q = ((y - b) * (c - a) - (z - a) * (e - b)) / l; d = q if d is None else smax(d, q, .05)
        return d
    def side(s):  # window outlines (z, y), clockwise seen from +x
        f = lambda p0, p1, y: p0[0] + (p1[0] - p0[0]) * (y - p0[1]) / (p1[1] - p0[1]); y0, y1, m = .975, s.roof - .085, s.pil_z(); A = lambda y: f(s.a0, s.a1, y) - .13; B = lambda y: f(s.b0, s.b1, y) + .13
        return [[(m + .035, y0), (m + .035, y1), (A(y1), y1), (A(y0), y0)], [(B(y0 + .02), y0 + .02), (B(y1), y1), (m - .035, y1), (m - .035, y0)]]
    def pil_z(s): return (s.a0[0] + s.b0[0]) / 2 + .1
    def wins(s, x, y, z, g):  # negative inside a window opening
        ax = np.abs(x); d = None
        for P in s.side(): q = smax(s.poly(z, y, P) + g, .5 - ax, .01); d = q if d is None else np.minimum(d, q)
        t = lambda p0, p1: (y - p0[1]) / (p1[1] - p0[1]); wsc = lambda p0, p1, lo, hi, sg: smax(smax(ax - (.70 - .12 * t(p0, p1)) , np.maximum(p0[1] + lo - y, y - p1[1] + hi), .05) + g, -(z - (p0[0] + p1[0]) / 2) * sg - .55, .01)
        F_ = wsc(s.a0, s.a1, .045, .035, 1); R_ = wsc(s.b0, s.b1, .07, .06, -1); F_ = np.maximum(F_, -(z - s.a1[0] + .12)); R_ = np.maximum(R_, z - s.b1[0] - .12)
        inner = s.cab(x, y, z) + .055; return np.maximum(np.minimum(d, np.minimum(F_, R_)), -inner)
    def glass(s, x, y, z): return smax(s.cab(x, y, z) + .013, smax(.90 - y, -(s.cab(x, y, z) + .05), .004), .004)
def project(f, p, axis, sgn, far=1.5):  # march a point onto the surface along an axis
    p = np.array(p, float); p[axis] = sgn * far
    for _ in range(60):
        v = float(f(*[np.array([q]) for q in p])[0]); p[axis] -= sgn * v * .7
        if abs(v) < 2e-4: break
    return p
def line(k, m, f, pts, axis, sgn, r=.004, n=10, seg=5, lift=0., closed=False):
    Q = []; P = pts + [pts[0]] if closed else pts
    for a, b in zip(P, P[1:]):
        c = max(1, int(np.linalg.norm(np.array(b) - np.array(a)) / .08)); Q += [np.array(a) + (np.array(b) - np.array(a)) * t / c for t in range(c)]
    Q.append(np.array(P[-1])); R = [project(f, q, axis, sgn) for q in Q]
    for q in R: q[axis] += sgn * lift
    k.sweep(m, R, [(r * math.cos(t), r * math.sin(t)) for t in np.linspace(0, 2 * PI, seg, False)])
def wheel(k, x, r, z, q, w=.21, spokes=5, dark=0):
    rim = 'rim' if not dark else 'steelD'; R = r * .70
    with k.at((x, r, z), (0, 0, -q * PI / 2)):  # local y points outwards
        k.lathe('tyre', [(R, -w / 2), (r - .035, -w / 2), (r - .008, -w / 2 + .03), (r, -w / 2 + .055), (r, -.012), (r - .008, -.008), (r - .008, .008), (r, .012), (r, w / 2 - .055), (r - .008, w / 2 - .03), (r - .035, w / 2), (R + .012, w / 2 + .004), (R, w / 2 - .01)], 40, cap=False)
        k.lathe(rim, [(R + .008, w / 2 - .004), (R + .004, w / 2 + .006), (R - .014, w / 2 + .004), (R - .022, w / 2 - .03), (R - .03, -w / 2 + .02)], 40, cap=False); k.lathe('under', [(R - .02, -w / 2 + .02), (0, -w / 2 + .02)], 24, cap=False); k.cyl('disc', R * .74, R * .74, .02, 0, -.01, 0, seg=28)
        for i in range(spokes):
            with k.at((0, 0, 0), (0, 2 * PI * i / spokes, 0)):
                for a in (-.13, .13): k.ext([(-.012, .03), (.012, .03), (.017, R - .012), (-.017, R - .012)], rim, .03, bev=.005, p=(0, w / 2 - .012, 0), r=(PI / 2, a, 0), cls='V')
        k.cyl(rim, .058, .05, .035, 0, w / 2 - .02, 0, seg=20); k.cyl('trim', .03, .03, .006, 0, w / 2, 0, seg=14)
        for i in range(5): a = 2 * PI * i / 5 + .3; k.cyl('steelD', .008, .008, .01, .038 * math.sin(a), w / 2, .038 * math.cos(a), seg=6)
def liner(k, q, s, zz, n=18):  # dark half tunnel over the wheel
    R = s.r + .050; V = [(x, s.r + R * math.sin(t), zz + R * math.cos(t)) for x in (q * .58, q * (s.W - .05)) for t in np.linspace(-.35, PI + .35, n)]; k.put('under', V, [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)], smooth=3); k.put('under', [(q * .585, s.r, zz)] + V[:n], [(0, i + 1, i + 2) for i in range(n - 1)])
def panelcut(s, f, reg, th=.004):  # thin skin over the body limited by a region
    return lambda x, y, z: smax(smax(f(x, y, z) - th, reg(x, y, z), .008), -(f(x, y, z) + .02), .004)
def car(name, s, police=False, tail='bar', grille=1, spokes=5, dark=0, rack=0, body='paint', h=.0125, keep=.085):
    k = Prop(name, lo=.10); f = s.full; b = (np.array([-1.03, .12, -s.L - .05]), np.array([1.03, s.roof + .06, s.L + .05])); k.solid(body, s.shell, *b, h, keep); k.solid('glass', s.glass, (-.86, .86, -s.L - .02), (.86, s.roof + .03, s.a0[0] + .12), .016, .14)
    # dark tub behind arches and windows
    k.box('under', 1.3, .3, s.L * 2 - .5, 0, .40, 0, .05); k.box('seat', 1.3, .05, 1.9, 0, .84, (s.a0[0] + s.b0[0]) / 2, .02)
    for q in (1, -1):
        for zz in (s.wb, -s.wb): liner(k, q, s, zz); wheel(k, q * (s.W - .115), s.r, zz, q, spokes=spokes, dark=dark)
        # seams: doors, sill, handles, window trim
        m, y0 = s.pil_z(), .29; zf = min(s.a0[0] - .04, s.wb - s.r - .12); zr = -s.wb + .30
        P = lambda *l: [(0, y, z) for z, y in l]; g = lambda l, **a: line(k, 'gap', f, P(*l), 0, q, .0045, **a)
        g([(s.a0[0] - .06, .94), (zf + .02, .72), (zf, y0)]); g([(m, .95), (m, y0)]); g([(zr + .02, .95), (zr + .02, .74), (zr + .12, .48), (zr + .16, y0)]); g([(zf, y0), (zr + .16, y0)])
        line(k, 'chrome' if not dark else 'trim', f, P((s.a0[0] - .10, .955), (s.b0[0] + .13, .965)), 0, q, .008, lift=.001); line(k, 'trim', f, P((s.wb - .47, .30), (-s.wb + .47, .30)), 0, q, .022, seg=8, lift=-.004)
        for zz in (m + .16, zr + .22): p = project(f, (0, .80, zz), 0, q); k.box(body if not police else 'white', .022, .026, .17, p[0] + q * .012, .80, zz, .01); k.box('gap', .006, .04, .15, p[0] + q * .001, .80, zz, .002)
        for W_ in s.side():  # rubber round the side windows, with rounded corners
            C_ = []
            for i in range(4):
                a, b, d = [np.array(W_[(i + j) % 4]) for j in (-1, 0, 1)]; u = b + (a - b) / np.linalg.norm(a - b) * .07; v = b + (d - b) / np.linalg.norm(d - b) * .07; C_ += [tuple(u * (1 - t) ** 2 + 2 * b * t * (1 - t) + v * t * t) for t in (0, .33, .67, 1)]
            line(k, 'trim', s.cab, P(*C_), 0, q, .0095, lift=-.002, closed=True)
        # mirror
        p = project(f, (0, .97, s.a0[0] - .20), 0, q); k.box('trim', .12, .03, .06, p[0] + q * .03, .985, s.a0[0] - .2, .012); k.box(body, .20, .135, .10, p[0] + q * .15, 1.03, s.a0[0] - .20, .045); k.box('lens', .16, .10, .012, p[0] + q * .15, 1.03, s.a0[0] - .255, .005); k.box('amber', .06, .012, .012, p[0] + q * .22, 1.03, s.a0[0] - .147, .004)
        # lamps are skins over the body, so they follow its curves
        hy = .665 + .02 * s.sq; reg = lambda x, y, z: smax(smax(np.abs(y - hy - .10 * (np.abs(x) - .62)) - .058, np.abs(np.abs(x) - .64) - .185, .05), 1.2 - z, .01); 
    k.solid('lens', panelcut(s, f, reg, .004), (-.95, .52, 1.2), (.95, .82, s.L + .03), .010, .25)
    for q in (1, -1):
        for x in (.55, .70): p = project(f, (q * x, hy + .10 * (x - .62), 0), 2, 1, 2.4); k.lathe('head', [(0, .016), (.022, .012), (.034, 0)], 16, (p[0], p[1], p[2] - .001), (PI / 2, q * .25, 0), cap=False); k.torus('chrome', .036, .005, p[0], p[1], p[2] + .001, 20, 6, ry=q * .25)
        line(k, 'drl', f, [(q * .47, hy - .066, 0), (q * .66, hy - .05, 0), (q * .80, hy - .03, 0)], 2, 1, .0075, lift=.003)
    ty = .745; rt = (lambda x, y, z: smax(smax(np.abs(y - ty) - .045, np.abs(x) - .80, .03), 1.5 + z, .01)) if tail == 'bar' else (lambda x, y, z: smax(smax(np.abs(y - ty - .02) - .115, np.abs(np.abs(x) - .76) - .085, .05), 1.5 + z, .01)); k.solid('tailD', panelcut(s, f, rt, .005), (-1, .55, -s.L - .03), (1, .92, -1.5), .010, .25)
    for q in (1, -1):
        if tail == 'bar': line(k, 'tail', f, [(q * .30, ty, 0), (q * .60, ty, 0), (q * .795, ty + .01, 0)], 2, -1, .013, lift=.004, seg=8); line(k, 'tail', f, [(q * .55, ty - .024, 0), (q * .78, ty - .022, 0)], 2, -1, .007, lift=.004)
        else: line(k, 'tail', f, [(q * .70, ty + .10, 0), (q * .80, ty + .10, 0), (q * .82, ty - .05, 0), (q * .72, ty - .06, 0)], 2, -1, .012, lift=.004, closed=True, seg=7)
        p = project(f, (q * .62, .36, 0), 2, -1, 2.4); k.box('tail', .16, .025, .01, p[0], .36, p[2], .004); k.cyl('chrome', .035, .035, .10, q * .55, .27, -s.L + .07, rx=PI / 2, seg=18); k.cyl('gap', .028, .028, .012, q * .55, .27, -s.L + .018, rx=PI / 2, seg=16)
    # nose: grille, intake, badge, plates, bonnet and boot seams
    gr = lambda x, y, z: smax(smax(np.abs(y - .60) - (.055 if grille else .02), np.abs(x) - .40, .04), 1.6 - z, .01); lo = lambda x, y, z: smax(smax(np.abs(y - .36) - .055, np.abs(x) - .62, .05), 1.6 - z, .01); k.solid('trim', panelcut(s, f, lambda x, y, z: np.minimum(gr(x, y, z), lo(x, y, z)), .003), (-.7, .27, 1.6), (.7, .70, s.L + .03), .010, .2)
    if grille:
        for i in range(4): line(k, 'chrome' if i in (0, 3) else 'steelD', f, [(-.37, .555 + i * .03, 0), (.37, .555 + i * .03, 0)], 2, 1, .005, lift=.004)
    p = project(f, (0, .66, 0), 2, 1, 2.4); k.cyl('chrome', .04, .036, .014, 0, .672, p[2] - .004, rx=PI / 2, seg=20)
    for sg, y in ((1, .45), (-1, .55)):
        p = project(f, (0, y, 0), 2, sg, 2.4); z = p[2] + sg * .012; k.box('plateY', .50, .108, .012, 0, y, z, .004); k.box('stripB', .045, .098, .004, sg * .222, y, z + sg * .006, .001)
        for i, wd in enumerate((.03, .03, .03, .012, .03, .03, .012, .03, .03)): k.box('ink', wd, .062, .003, sg * (.165 - i * .042), y, z + sg * .0068, .0008)
    line(k, 'gap', f, [(-.66, 0, s.L - .30), (-.70, 0, s.a0[0] + .12), (-.4, 0, s.a0[0] + .09), (.4, 0, s.a0[0] + .09), (.70, 0, s.a0[0] + .12), (.66, 0, s.L - .30)], 1, 1, .0045); line(k, 'gap', f, [(-.72, .86, 0), (-.6, .64, 0), (.6, .64, 0), (.72, .86, 0)], 2, -1, .0045)
    for q in (1, -1): line(k, body, f, [(q * .30, 0, s.L - .45), (q * .42, 0, s.a0[0] + .2)], 1, 1, .011, lift=-.004, seg=7); 
    for q in (.42, -.18): a = project(f, (q, 0, s.a0[0] + .06), 1, 1, 2); c = project(f, (q + .38, 0, s.a0[0] - .10), 1, 1, 2); k.rod('trim', a + (0, .012, 0), c + (0, .014, 0), .007, 5)
    c = project(f, (0, 0, s.b1[0] + .12), 1, 1, 2); k.box(body if not police else 'white', .035, .05, .12, 0, c[1] + .015, c[2], .015)
    for p0, p1, lo, hi, sg in ((s.a0, s.a1, .045, .035, 1), (s.b0, s.b1, .07, .06, -1)):  # rubber round the screens
        ya, yb = p0[1] + lo, p1[1] - hi; w = lambda y: .70 - .12 * (y - p0[1]) / (p1[1] - p0[1]); C_ = [(w(ya) - .05, ya), (w(ya + .05), ya + .05), (w(yb - .05), yb - .05), (w(yb) - .05, yb)]; line(k, 'trim', s.cab, [(x, y, 0) for x, y in C_ + [(-x, y) for x, y in C_[::-1]]], 2, sg, .010, lift=-.002, closed=True)
    if rack:
        for q in (1, -1): zz = [s.a1[0] - .25, (s.a1[0] + s.b1[0]) / 2, s.b1[0] + .2]; P = [project(f, (q * .56, 0, z), 1, 1, 2) + (0, .045, 0) for z in zz]; k.tube('alu', [P[0] - (0, .045, 0), P[0], P[1], P[2], P[2] - (0, .045, 0)], .014, m=7, sub=4)
    if police:
        for q in (1, -1):
            st = lambda x, y, z, y0=.62, w=.075: smax(np.abs(y - y0 + .02 * z) - w, np.abs(z) - 1.75, .01)
        arches = lambda x, y, z: -np.minimum(L(z - s.wb, y - s.r), L(z + s.wb, y - s.r)) + s.r + .065
        k.solid('navy', lambda x, y, z: smax(smax(f(x, y, z) - .0035, np.maximum(np.maximum(st(x, y, z), arches(x, y, z)), .7 - np.abs(x)), .004), -(f(x, y, z) + .015), .004), (-1, .45, -1.9), (1, .80, 1.9), .012, .2); k.solid('refl', lambda x, y, z: smax(smax(f(x, y, z) - .0035, np.maximum(np.maximum(st(x, y, z, .515, .014), arches(x, y, z)), .7 - np.abs(x)), .003), -(f(x, y, z) + .015), .003), (-1, .42, -1.9), (1, .60, 1.9), .010, .25)
        y = s.roof + .035; k.box('trim', 1.1, .035, .24, 0, y, -.35, .015); k.box('lens', 1.14, .10, .27, 0, y + .06, -.35, .04)
        for i in range(8): k.box('steelD', .11, .05, .285, -.49 + i * .14, y + .06, -.35, .01)
        k.box('steelD', 1.0, .30, .03, 0, .47, s.L + .06, .015)
        for q in (1, -1): k.tube('steelD', [(q * .40, .30, s.L - .02), (q * .42, .33, s.L + .10), (q * .42, .62, s.L + .09), (q * .38, .70, s.L + .02)], .024, m=8, sub=5)
    return k
def fleet():
    H = Shape(L=2.02, wb=1.27, r=.33, hood=[(-2.2, .90), (-1.6, 1.0), (.6, .98), (1.0, .93), (1.6, .86), (2.1, .76)], roof=1.47, a0=(1.0, .93), a1=(.30, 1.42), b0=(-1.86, .98), b1=(-1.50, 1.40)); car('hatch', H, tail='c', spokes=5)
    S_ = Shape(L=2.20, wb=1.36, r=.335, hood=[(-2.3, .90), (-1.95, .985), (-1.2, .985), (.7, .97), (1.05, .92), (1.7, .84), (2.3, .72)], roof=1.41, a0=(1.05, .92), a1=(.20, 1.37), b0=(-1.72, .98), b1=(-.92, 1.36)); car('sedan', S_, tail='bar', spokes=7)
    U_ = Shape(L=2.17, W=.94, wb=1.33, r=.365, hood=[(-2.3, .98), (-1.8, 1.04), (.6, 1.03), (1.05, 1.0), (1.7, .95), (2.2, .84)], roof=1.66, a0=(1.0, 1.0), a1=(.38, 1.60), b0=(-2.02, 1.02), b1=(-1.72, 1.57), sq=1, floor=.26, arch=.07); car('suv', U_, tail='c', spokes=5, dark=1, rack=1)
    car('police', S_, police=True, tail='bar', body='white', spokes=5, dark=1, grille=0)
