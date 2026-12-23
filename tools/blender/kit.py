"""Hard-surface kit. Author in game space (x, y up, z forward). Pieces are collected per (object, material, class):
class L = gets a place in the light-map atlas, class V = small part, light is baked into its vertices."""
import bpy, math, numpy as np, random
from contextlib import contextmanager
from sdf import make, to_bl
rnd = random.Random(77); PI = math.pi
def eul(x, y, z):  # three.js order YXZ
    cx, sx, cy, sy, cz, sz = math.cos(x), math.sin(x), math.cos(y), math.sin(y), math.cos(z), math.sin(z)
    return np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]) @ np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
def rr(x, y, w, h, r, n=8):  # rounded rectangle, counter-clockwise
    r = max(1e-4, min(r, w / 2 - 1e-4, h / 2 - 1e-4)); P = []
    for cx, cy, a in ((x + w - r, y + r, -90), (x + w - r, y + h - r, 0), (x + r, y + h - r, 90), (x + r, y + r, 180)):
        for i in range(n + 1): t = math.radians(a + 90 * i / n); P.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    return P
def oval(cx, cy, rx, ry, n=64): return [(cx + rx * math.cos(2 * PI * i / n), cy + ry * math.sin(2 * PI * i / n)) for i in range(n)]
_box, _cyl = {}, {}
def outward(V, Fc):  # closed solids always face outwards
    n = {}
    for f in Fc:
        for a, b in zip(f, f[1:] + f[:1]): n[(a, b)] = n.get((a, b), 0) + 1
    if any(c != 1 or (b, a) not in n for (a, b), c in n.items() if a != b): return Fc
    T = np.array([(f[0], f[i], f[i + 1]) for f in Fc for i in range(1, len(f) - 1)]); Q = V - V.mean(0); vol = np.einsum('ij,ij->', Q[T[:, 0]], np.cross(Q[T[:, 1]], Q[T[:, 2]])); return [f[::-1] for f in Fc] if vol < 0 else Fc
class Kit:
    def __init__(s): s.st = [(np.eye(3), np.zeros(3))]; s.by = {}; s.obj = 'static'; s.force = None
    @contextmanager
    def at(s, p, r=(0, 0, 0)):
        R, T = s.st[-1]; s.st.append((R @ eul(*r), R @ np.array(p, float) + T)); yield; s.st.pop()
    @contextmanager
    def on(s, obj, force=None):
        a, b = s.obj, s.force; s.obj, s.force = obj, force; yield; s.obj, s.force = a, b
    def put(s, mat, V, Fc, p=(0, 0, 0), r=(0, 0, 0), uv=None, cls=None, smooth=.6):
        """uv: per-vertex, optional"""
        V = np.asarray(V, float); Fc = outward(V, [tuple(int(i) for i in f) for f in Fc]); R, T = s.st[-1]; W = (V @ eul(*r).T + np.array(p, float)) @ R.T + T
        if cls is None: cls = s.force or ('L' if np.linalg.norm(V.max(0) - V.min(0)) > .27 else 'V')
        s.by.setdefault((s.obj, mat, cls), []).append((W, Fc, uv, smooth))
    def box(s, mat, w, h, d, x, y, z, rad=.012, rx=0, ry=0, rz=0, **k):
        rad = min(rad, w / 2.05, h / 2.05, d / 2.05); key = (round(w, 4), round(h, 4), round(d, 4), round(rad, 4))
        if key not in _box:
            import bmesh; b = bmesh.new(); bmesh.ops.create_cube(b, size=1); [setattr(v, 'co', (v.co.x * w, v.co.y * h, v.co.z * d)) for v in b.verts]
            if rad > .0012: bmesh.ops.bevel(b, geom=b.edges[:], offset=rad, segments=1 if max(w, h, d) < .06 else 2 if rad < .03 else 4, profile=.5, affect='EDGES')
            b.verts.index_update(); _box[key] = ([tuple(v.co) for v in b.verts], [tuple(v.index for v in f.verts) for f in b.faces]); b.free()
        V, Fc = _box[key]; s.put(mat, V, Fc, (x, y, z), (rx, ry, rz), **k)
    def ext(s, outline, mat, d, z=0, bev=.005, holes=(), seg=2, p=(0, 0, 0), r=(0, 0, 0), **k):  # bevelled plate lying in xy, from z to z+d
        cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
        for P in (outline, *holes): sp = cu.splines.new('POLY'); sp.points.add(len(P) - 1); sp.points.foreach_set('co', [c for q in P for c in (*q, 0, 1)]); sp.use_cyclic_u = True
        bev = min(bev, d / 2.05); cu.extrude = d / 2 - bev; cu.bevel_depth = bev; cu.bevel_resolution = seg - 1; cu.offset = -bev; ob = bpy.data.objects.new('c', cu); me = ob.to_mesh(); V = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); V[:, 2] += z + d / 2
        Fc = [tuple(q.vertices) for q in me.polygons]; ob.to_mesh_clear(); bpy.data.objects.remove(ob); bpy.data.curves.remove(cu); s.put(mat, V, Fc, p, r, **k)
    def lathe(s, mat, prof, seg, p=(0, 0, 0), r=(0, 0, 0), sx=1, sz=1, cap=True, **k):  # profile (radius, y)
        k.setdefault('smooth', 3)
        V = [(rr_ * math.sin(2 * PI * i / seg) * sx, y, rr_ * math.cos(2 * PI * i / seg) * sz) for rr_, y in prof for i in range(seg)]; Fc = []
        for a in range(len(prof) - 1):
            for i in range(seg): j = (i + 1) % seg; Fc.append((a * seg + i, a * seg + j, (a + 1) * seg + j, (a + 1) * seg + i))
        if cap and prof[0][0] > 1e-5: Fc.append(tuple(range(seg))[::-1])
        if cap and prof[-1][0] > 1e-5: Fc.append(tuple((len(prof) - 1) * seg + i for i in range(seg)))
        s.put(mat, V, Fc, p, r, **k)
    def cyl(s, mat, r0, r1, h, x, y, z, rx=0, rz=0, seg=28, bev=None, **k):
        b = min(r0, r1, h) * .18 if bev is None else bev; s.lathe(mat, [(r0 - b, -h / 2), (r0, -h / 2 + b), (r1, h / 2 - b), (r1 - b, h / 2)], seg, (x, y, z), (rx, 0, rz), **k)
    def torus(s, mat, R, r, x, y, z, n=64, m=12, sx=1, sy=1, sz=1, rx=0, ry=0, **k):
        V = [((R + r * math.cos(b)) * math.cos(a) * sx, (R + r * math.cos(b)) * math.sin(a) * sy, r * math.sin(b) * sz) for a in np.linspace(0, 2 * PI, n, False) for b in np.linspace(0, 2 * PI, m, False)]
        Fc = [(i * m + j, ((i + 1) % n) * m + j, ((i + 1) % n) * m + (j + 1) % m, i * m + (j + 1) % m) for i in range(n) for j in range(m)]; s.put(mat, V, Fc, (x, y, z), (rx, ry, 0), **k)
    def tube(s, mat, pts, r, m=12, sub=8, **k):  # smooth cable through points
        P = np.array(pts, float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); C = []
        for i in range(1, len(Q) - 2):
            for t in np.linspace(0, 1, sub, i == len(Q) - 3): a, b, c, d = Q[i - 1:i + 3]; C.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
        s.sweep(mat, C, [(r * math.cos(t), r * math.sin(t)) for t in np.linspace(0, 2 * PI, m, False)], **k)
    def sweep(s, mat, C, prof, up=None, **k):
        k.setdefault('smooth', 3); C = np.array(C); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; n = np.cross(T[0], (0, 1, .1)) if up is None else np.array(up, float); V = []; m = len(prof)
        for i in range(len(C)):
            n = n - T[i] * np.dot(n, T[i]); n /= np.linalg.norm(n) + 1e-9; b = np.cross(T[i], n)
            for u, v in prof: V.append(C[i] + n * u + b * v)
        Fc = [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(len(C) - 1) for j in range(m)] + [tuple(range(m))[::-1], tuple((len(C) - 1) * m + j for j in range(m))]; s.put(mat, V, Fc, **k)
    def strap(s, mat, pts, w, th=.004, up=(0, 0, 1), sub=8, **k):  # flat webbing; up = normal at the start
        P = np.array(pts, float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); C = []
        for i in range(1, len(Q) - 2):
            for t in np.linspace(0, 1, sub, i == len(Q) - 3): a, b, c, d = Q[i - 1:i + 3]; C.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
        q = th * .4; s.sweep(mat, C, [(th / 2, -w / 2 + q), (th / 2, w / 2 - q), (0, w / 2), (-th / 2, w / 2 - q), (-th / 2, -w / 2 + q), (0, -w / 2)], up=up, **k)
    def screw(s, x, y, z, r=.0072, mat='steel', plain=False):
        a0 = rnd.random() * 6.28; S = 10; V, Fc = [], []; prof = [(1.0, 0), (1.0, .22), (.80, .42)] + ([(.0, .5)] if plain else [(.42, .44), (.40, .12)])
        for rr_, h in prof:
            for i in range(S): t = a0 + 2 * PI * i / S; V.append((r * rr_ * math.cos(t), r * rr_ * math.sin(t), r * h))
        for a in range(len(prof) - 1):
            for i in range(S): j = (i + 1) % S; Fc.append((a * S + i, a * S + j, (a + 1) * S + j, (a + 1) * S + i))
        if not plain: Fc.append(tuple((len(prof) - 1) * S + i for i in range(S)))
        s.put(mat, V, Fc, (x, y, z), cls='V')
    def plate(s, mat, w, h, x, y, z=0, d=.012, r=.02, n=0, screws=True, bev=.003, sr=.0068, m=0):
        s.ext(rr(x - w / 2, y - h / 2, w, h, r, 5), mat, d, z, bev)
        if not screws: return
        a, b = w / 2 - .026, h / 2 - .026
        for i in (-1, 1):
            for j in (-1, 1): s.screw(x + i * a, y + j * b, z + d, sr)
        for k in range(1, n + 1):
            for j in (-1, 1): s.screw(x - a + 2 * a * k / (n + 1), y + j * b, z + d, sr)
        for k in range(1, m + 1):
            for i in (-1, 1): s.screw(x + i * a, y - b + 2 * b * k / (m + 1), z + d, sr)
    def pad(s, w, h, x, y, d=.075, z=0, mat='pad', n=None):  # quilted cushion puffed towards +z, soft creases, piped edge
        nx, ny = (n or max(12, min(30, int(w / .032)))), (n or max(12, min(30, int(h / .032)))); g = lambda k: (lambda u: np.sign(u) * (1 - (1 - np.abs(u)) ** 1.75))(np.linspace(-1, 1, k + 1)); U, Vv = np.meshgrid(g(nx), g(ny), indexing='ij'); f = lambda a, q: 1 - np.abs(a) ** q
        qx, qy = max(4, 7 * w / .6), max(4, 7 * h / .6); base = np.power(np.clip(f(U, qx) * f(Vv, qy), 0, 1), .40) * (.80 + .20 * (1 - U * U) * (1 - Vv * Vv)); ph = [rnd.random() * 6.28 for _ in range(8)]; X, Y = U * w / 2, Vv * h / 2; e = np.maximum(np.abs(U), np.abs(Vv)) ** 3
        wr = sum(np.sin(X * a + Y * b + p + 1.5 * np.sin(X * 9 + Y * 6 + p)) for a, b, p in ((38, 15, ph[0]), (-22, 41, ph[1]), (55, -30, ph[2]))) / 3
        sag = .10 * np.sin(X * 4 / max(w, .2) + ph[3]) * np.sin(Y * 3 / max(h, .2) + ph[4]); Z = z + d * (base * (1 + sag) + .035 * wr * e * base + .02 * np.sin(X * 14 + ph[5]) * np.sin(Y * 11 + ph[6]) * base); shr = 1 - .010 / np.array([w, h]); V = np.stack([x + X * shr[0], y + Y * shr[1], Z], -1).reshape(-1, 3)
        q = ny + 1; Fc = [(i * q + j, (i + 1) * q + j, (i + 1) * q + j + 1, i * q + j + 1) for i in range(nx) for j in range(ny)]; o = rnd.random(); s.put(mat, V, Fc, uv=np.stack([X + o, Y + o], -1).reshape(-1, 2), cls='L', smooth=3)
    def mesh(s, ob, mat, p=(0, 0, 0), r=(0, 0, 0), cls=None, sc=1, keep=False):  # take over an existing Blender mesh (Blender axes)
        me = ob.data; V = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); V = np.stack([V[:, 0], V[:, 2], -V[:, 1]], 1) * sc; s.put(mat, V, [tuple(q.vertices) for q in me.polygons], p, r, cls=cls, smooth=3)
        if not keep: bpy.data.objects.remove(ob)
    def flush(s, mats):
        out = []
        for (obj, mat, cls), l in s.by.items():
            V, Fc, UV, sm = [], [], [], []; o = 0
            for W, f, uv, a in l:
                V.append(W); Fc += [tuple(i + o for i in t) for t in f]; UV.append(np.full((len(W), 2), np.nan) if uv is None else uv); sm += [a > 2] * len(f); o += len(W)
            V, UV = np.vstack(V), np.vstack(UV); ob = make(f'{obj}__{mat}__{cls}', to_bl(V), Fc, mats[mat]); me = ob.data; me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.set_sharp_from_angle(angle=.62)
            soft = np.array(sm); e = np.zeros(len(me.edges), bool)
            # planar projection per face (metres), or the piece's own uv
            vi = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', vi); lt = np.zeros(len(me.polygons), np.int32); me.polygons.foreach_get('loop_total', lt); N = np.zeros(len(me.polygons) * 3); me.polygons.foreach_get('normal', N); N = np.repeat(N.reshape(-1, 3), lt, 0); C = to_bl(V)[vi]
            up = np.where((np.abs(N[:, 2]) > .8)[:, None], [[0, 1, 0]], [[0, 0, 1]]); uu = np.cross(up, N); uu /= np.linalg.norm(uu, axis=1, keepdims=True) + 1e-9; vv = np.cross(N, uu); auto = np.stack([(C * uu).sum(1), (C * vv).sum(1)], 1); own = UV[vi]; ax = np.abs(N).argmax(1); dom = np.stack([np.where(ax == 0, C[:, 1], C[:, 0]), np.where(ax == 2, C[:, 1], C[:, 2])], 1); auto = np.where(np.repeat(soft, lt)[:, None], dom, auto); uvl = np.where(np.isnan(own), auto, own)
            layer = me.uv_layers.new(name='tile'); layer.data.foreach_set('uv', uvl.ravel().astype(np.float32)); out.append(ob)
        s.by = {}; return out
