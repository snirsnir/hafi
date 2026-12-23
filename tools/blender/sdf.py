"""Smooth solid modelling for Blender: distance fields -> OpenVDB -> clean meshes with exact normals.
Everything is authored in game space (x right of the picture = character's left, y up, z forward, metres) and converted to Blender on output."""
import numpy as np, bpy, openvdb
F = np.float32
def L(*a): return np.sqrt(sum(np.square(q) for q in a))
def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def mn(*a):
    r = a[0]
    for q in a[1:]: r = np.minimum(r, q)
    return r
def mx(*a):
    r = a[0]
    for q in a[1:]: r = np.maximum(r, q)
    return r
def ell(x, y, z, c, r):
    a, b, d = (x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]; k0 = L(a, b, d); k1 = L(a / r[0], b / r[1], d / r[2]); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
def box(x, y, z, c, h, r=0.0):
    a, b, d = np.abs(x - c[0]) - h[0] + r, np.abs(y - c[1]) - h[1] + r, np.abs(z - c[2]) - h[2] + r
    return L(np.maximum(a, 0), np.maximum(b, 0), np.maximum(d, 0)) + np.minimum(mx(a, b, d), 0) - r
def cap(x, y, z, a, b, r0, r1=None):
    r1 = r0 if r1 is None else r1; ab = [b[i] - a[i] for i in range(3)]; q = sum(t * t for t in ab) or 1e-9
    h = np.clip(((x - a[0]) * ab[0] + (y - a[1]) * ab[1] + (z - a[2]) * ab[2]) / q, 0, 1); return L(x - a[0] - ab[0] * h, y - a[1] - ab[1] * h, z - a[2] - ab[2] * h) - (r0 + (r1 - r0) * h)
def cyl(x, y, z, c, r, h, ax=1, e=0.003):  # rounded cylinder along an axis
    p = [x - c[0], y - c[1], z - c[2]]; t = p.pop(ax); return smax(L(*p) - r, np.abs(t) - h, e)
def groove(d, s, w=0.0011, depth=0.0022):  # panel line: cut where s crosses 0, only near the surface
    return smax(d, -mx(np.abs(s) - w, -d - depth), 0.0008)
def rr2(u, v, hu, hv, r):  # 2D rounded rectangle
    a, b = np.abs(u) - hu + r, np.abs(v) - hv + r; return L(np.maximum(a, 0), np.maximum(b, 0)) + np.minimum(np.maximum(a, b), 0) - r

def to_bl(v): return np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)

def mesh(name, f, lo, hi, h=0.0012, mat=None, xf=None, mirror=False, adapt=0.0, collection=None, keep=1.0):
    """f(x,y,z)->distance on a grid lo..hi with voxel h. xf: maps Nx3 local points to game space (rigid)."""
    ax = [np.arange(lo[i], hi[i] + h, h, dtype=F) for i in range(3)]; X, Y, Z = np.meshgrid(*ax, indexing='ij', sparse=True)
    D = np.asarray(np.broadcast_to(f(X, Y, Z), [len(a) for a in ax]), F); band = 3 * h; g = openvdb.FloatGrid(band); g.copyFromArray(np.clip(D, -band, band).copy()); g.transform = openvdb.createLinearTransform(1.0)
    P, T, Q = g.convertToPolygons(isovalue=0.0, adaptivity=adapt); P = P.astype(np.float64)
    i0 = np.clip(np.floor(P).astype(int), 1, np.array(D.shape) - 3); fr = P - i0
    def samp(A, i0=i0, fr=fr):
        r = 0
        for a in (0, 1):
            for b in (0, 1):
                for c in (0, 1): r = r + A[i0[:, 0] + a, i0[:, 1] + b, i0[:, 2] + c] * (fr[:, 0] if a else 1 - fr[:, 0]) * (fr[:, 1] if b else 1 - fr[:, 1]) * (fr[:, 2] if c else 1 - fr[:, 2])
        return r
    N = np.stack([samp(np.roll(D, -1, k)) - samp(np.roll(D, 1, k)) for k in range(3)], 1); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
    P = P * h + np.array(lo); faces = [tuple(t[::-1]) for t in T.tolist()] + [tuple(q[::-1]) for q in Q.tolist()]
    if xf is not None: P0 = xf(np.zeros((1, 3))); N = xf(N) - P0; P = xf(P)
    if mirror: P[:, 0] *= -1; N[:, 0] *= -1; faces = [t[::-1] for t in faces]
    ob = make(name, to_bl(P), faces, mat, collection); me = ob.data
    # make sure the faces look outwards
    p0 = me.polygons[len(me.polygons) // 2]
    s = sum(np.dot(np.array(me.polygons[i].normal), to_bl(N[me.polygons[i].vertices[0]][None])[0]) for i in range(0, len(me.polygons), max(1, len(me.polygons) // 50)))
    if s < 0: me.flip_normals()
    if keep < 1:
        a = me.attributes.new('sn', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', to_bl(N).ravel().astype(F))
        m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = keep; bpy.context.view_layer.objects.active = ob; bpy.context.view_layer.update(); bpy.ops.object.modifier_apply({'object': ob}, modifier='d') if False else apply(ob)
        me = ob.data; n = np.zeros(len(me.vertices) * 3, F); me.attributes['sn'].data.foreach_get('vector', n); NN = n.reshape(-1, 3); NN = NN / (np.linalg.norm(NN, axis=1, keepdims=True) + 1e-9); me.attributes.remove(me.attributes['sn'])
    else: NN = to_bl(N)
    me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.normals_split_custom_set_from_vertices(NN.tolist()); print(name, len(me.polygons), 'faces', flush=True); return ob

def apply(ob):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); ob.modifiers.clear(); old = ob.data; ob.data = me; bpy.data.meshes.remove(old)

def make(name, V, faces, mat=None, collection=None):
    me = bpy.data.meshes.new(name); me.from_pydata(V.tolist() if hasattr(V, 'tolist') else V, [], faces); me.update(); ob = bpy.data.objects.new(name, me); (collection or bpy.context.scene.collection).objects.link(ob)
    if mat: me.materials.append(mat)
    return ob
