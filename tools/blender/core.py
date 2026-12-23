"""Prop pipeline for HAFI IN AYALON.
Author in metres: x = left, y up, z = forward. A prop is a set of pieces, each with a named material.
save() bakes ambient occlusion with Cycles into the vertices and writes public/props.bin + props_lo.bin + src/gfx/props.json."""
import bpy, numpy as np, math, os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); ROOT = os.path.join(HERE, '..', '..')
import sdf; from sdf import *; from kit import Kit, rr, oval, PI
# material: colour, roughness, metalness, emission, painted per instance
MAT = {}
def mat(n, c, r=.5, m=0., e=0., paint=0):
    MAT[n] = ([((c >> k) & 255) / 255 for k in (16, 8, 0)], r, m, e, paint)
def bl(n):
    q = bpy.data.materials.get(n)
    if q: return q
    q = bpy.data.materials.new(n); q.use_nodes = True; c, r, m, e, p = MAT[n]; l = [v ** 2.2 for v in c]; b = q.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*l, 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = m
    if e: b.inputs['Emission Color'].default_value = (*l, 1); b.inputs['Emission Strength'].default_value = e
    return q
class Bl(dict):
    def __missing__(s, k): return bl(k)
MATS = Bl(); PROPS = {}
for _o in list(bpy.data.objects): bpy.data.objects.remove(_o)
class Prop(Kit):
    def __init__(s, name, lo=.3, ground=True, ao=.9, sub=0, spin=False): super().__init__(); s.name, s.lo, s.ground, s.ao, s.sub, s.raw, s.spin = name, lo, ground, ao, sub, [], spin; PROPS[name] = s
    def rod(s, m, a, b, r, seg=8, r2=None):
        a, b = np.array(a, float), np.array(b, float); d = b - a; L_ = np.linalg.norm(d); d /= L_; n = np.cross(d, (0, 1, 0) if abs(d[1]) < .9 else (1, 0, 0)); n /= np.linalg.norm(n); t = np.cross(d, n); r2 = r if r2 is None else r2
        V = [a + (n * math.cos(2 * PI * i / seg) + t * math.sin(2 * PI * i / seg)) * r for i in range(seg)] + [b + (n * math.cos(2 * PI * i / seg) + t * math.sin(2 * PI * i / seg)) * r2 for i in range(seg)]
        s.put(m, V, [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i) for i in range(seg)] + [tuple(range(seg))[::-1], tuple(range(seg, 2 * seg))], smooth=3)
    def ball(s, m, x, y, z, a, b, c, n=14): s.lathe(m, [(max(math.sin(PI * i / (n // 2)), 0) if 0 < i < n // 2 else 0, -math.cos(PI * i / (n // 2)) * b) for i in range(n // 2 + 1)], n, (x, y, z), sx=a, sz=c, cap=False)
    def solid(s, m, f, lo, hi, h, keep=1., both=False):  # distance field; both = modelled for x >= 0 and mirrored
        ob = sdf.mesh(s.name + m, f, lo, hi, h, MATS[m], keep=keep); s.raw.append(ob); return ob
    def quad(s, m, a, b, c, d): s.put(m, [a, b, c, d], [(0, 1, 2, 3)])
    def finish(s):
        s.objs = s.flush(MATS) + s.raw
        for o in s.objs: o.name = s.name + '|' + o.name
        return s.objs
def gather(ob):  # triangle soup with corner normals and corner AO
    me = ob.data; me.calc_loop_triangles(); T = np.zeros(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get('loops', T); vi = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', vi); V = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3)
    N = np.zeros(len(me.loops) * 3); me.corner_normals.foreach_get('vector', N); N = N.reshape(-1, 3); A = np.ones(len(me.loops)); c = me.attributes.get('ao')
    if c: q = np.zeros(len(me.loops) * 4, np.float32); c.data.foreach_get('color', q); A = q.reshape(-1, 4)[:, 0]
    # average the occlusion over corners that share vertex and normal
    k = np.concatenate([vi[:, None], np.round(N * 6).astype(int)], 1); u, inv = np.unique(k, axis=0, return_inverse=True); inv = inv.ravel(); A = (np.bincount(inv, A) / np.bincount(inv))[inv]
    return V[vi][T], N[T], A[T]
def table(objs, spin):
    P, N, C, M, F_ = [], [], [], [], []
    for o in objs:
        p, n, a = gather(o); c, r, m, e, paint = MAT[o.data.materials[0].name]; k = len(p); a = np.ones(k) if e > .5 else .22 + .78 * np.clip(a, 0, 1) ** 1.15
        P.append(p); N.append(n); C.append(np.sqrt(np.array(c)[None] ** 2.2 * a[:, None])); M.append(np.tile([r, m, min(1, e / 16)], (k, 1))); F_.append(np.full(k, paint))
    P, N, C, M, F_ = [np.concatenate(q) for q in (P, N, C, M, F_)]
    # author space -> three.js: half turn so that +z (front) becomes -z. spin leaves the front at +z
    s = -1 if not spin else 1; P = np.stack([s * P[:, 0], P[:, 2], -s * P[:, 1]], 1); N = np.stack([s * N[:, 0], N[:, 2], -s * N[:, 1]], 1); return P, N, C, M, F_
def pack(P, N, C, M, F_):
    S = float(np.abs(P).max()) * 1.0001; q = np.zeros(len(P), np.dtype([('p', '<i2', 3), ('n', 'i1', 3), ('f', 'u1'), ('c', 'u1', 3), ('m', 'u1', 3)])); q['p'] = np.round(P / S * 32767); q['n'] = np.round(N * 127); q['f'] = F_ * 255; q['c'] = np.round(np.clip(C, 0, 1) * 255); q['m'] = np.round(np.clip(M, 0, 1) * 255)
    u, i = np.unique(q, return_inverse=True); i = i.ravel().reshape(-1, 3); i = i[(i[:, 0] != i[:, 1]) & (i[:, 1] != i[:, 2]) & (i[:, 0] != i[:, 2])]; return S, u, i.ravel()
def bake(props, spp=96):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices(); [setattr(d, 'use', d.type == 'OPTIX') for d in p.devices]; s.cycles.device = 'GPU'; s.cycles.samples = spp; w = s.world or bpy.data.worlds.new('w'); s.world = w
    for q in props:
        for o in bpy.data.objects: o.hide_render = True
        g = None
        if q.ground: bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0)); g = bpy.context.object; g.name = 'ground'
        if getattr(q, 'wall', 0): bpy.ops.mesh.primitive_plane_add(size=60, location=(0, .004, 0), rotation=(PI / 2, 0, 0)); g = bpy.context.object
        w.light_settings.distance = q.ao; bpy.ops.object.select_all(action='DESELECT')
        for o in q.objs:
            o.hide_render = False; o.select_set(True); a = o.data.attributes.get('ao') or o.data.attributes.new('ao', 'FLOAT_COLOR', 'CORNER'); o.data.color_attributes.active_color = a
        bpy.context.view_layer.objects.active = q.objs[0]; bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
        if g: bpy.data.objects.remove(g)
def lower(ob, r):
    q = ob.copy(); q.data = ob.data.copy(); bpy.context.scene.collection.objects.link(q); m = q.modifiers.new('d', 'DECIMATE'); m.ratio = r; sdf.apply(q); me = q.data
    if me.polygons: me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.set_sharp_from_angle(angle=.7)
    return q
def save(only=None):
    ps = [p for n, p in PROPS.items()]; J = {}; out = {'props.bin': bytearray(), 'props_lo.bin': bytearray()}
    for p in ps:
        J[p.name] = {}
        for f, k in (('props.bin', 'hi'), ('props_lo.bin', 'lo')):
            objs = p.objs if k == 'hi' else [lower(o, p.lo) if len(o.data.polygons) > 24 and p.lo < 1 else o for o in p.objs]; S, v, i = pack(*table(objs, p.spin)); b = out[f]; w = 4 if len(v) > 65535 else 2; J[p.name][k] = dict(s=round(S, 6), v=len(b), n=len(v), i=len(b) + len(v) * 16, m=len(i), w=w); b += v.tobytes() + i.astype('<u4' if w == 4 else '<u2').tobytes()
            while len(b) % 4: b.append(0)
        print('%-14s %7d %7d tris' % (p.name, J[p.name]['hi']['m'] // 3, J[p.name]['lo']['m'] // 3), flush=True)
    for f, b in out.items(): open(os.path.join(ROOT, 'public', f), 'wb').write(b); print(f, len(b) // 1000, 'kB')
    json.dump(J, open(os.path.join(ROOT, 'src', 'gfx', 'props.json'), 'w'), separators=(',', ':'))
def look(objs, cams, out, res=(960, 600), spp=48, night=False):  # path-traced preview
    from mathutils import Vector
    s = bpy.context.scene; s.render.engine = 'CYCLES'; p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices(); [setattr(d, 'use', d.type == 'OPTIX') for d in p.devices]; s.cycles.device = 'GPU'; s.cycles.samples = spp; s.cycles.use_denoising = True; s.render.resolution_x, s.render.resolution_y = res; s.view_settings.view_transform = 'AgX'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.5, .6, .8, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .5
    for l, e, sz in (((5, -6, 7), 900, 4), ((-7, 3, 5), 350, 5)): d = bpy.data.lights.new('a', 'AREA'); d.energy = e; d.size = sz; o = bpy.data.objects.new('a', d); s.collection.objects.link(o); o.location = l; o.rotation_euler = (-Vector(l)).to_track_quat('-Z', 'Y').to_euler()
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, 0)); c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(c); s.camera = c
    for i, (p, t, f) in enumerate(cams): c.location = (p[0], -p[2], p[1]); c.rotation_euler = (Vector((t[0], -t[2], t[1])) - c.location).to_track_quat('-Z', 'Y').to_euler(); c.data.angle = math.radians(f); s.render.filepath = f'{out}{i}.png'; bpy.ops.render.render(write_still=True)
