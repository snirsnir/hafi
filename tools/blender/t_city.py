import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from core import *; import city
O = sys.argv[sys.argv.index('--') + 1]; city.build(); at = {}
for i, n in enumerate(('winA', 'winB', 'winC', 'winD', 'winE', 'winF')): at[n] = (-7.75 + i * 3.1, 4.6, 0)
for i, n in enumerate(('balcA', 'balcB', 'balcC', 'balcD', 'balcE', 'balcF')): at[n] = (-7.75 + i * 3.1, 7.8, 0)
for i, n in enumerate(('fins', 'finsB', 'ribbon', 'ribbonB')): at[n] = (11.5 + i * 2.9, 4.6, 0)
at.update(shopA=(-6.6, 0, 0), shopB=(0, 0, 0), shopC=(6.6, 0, 0), lamp=(-4, 0, 4), signal=(4, 0, 6), bench=(-1.5, 0, 4), bin=(-.2, 0, 4), bottles=(1.4, 0, 4), hydrant=(2.7, 0, 4), bollard=(3.3, 0, 4), planter=(-7, 0, 4), cabinet=(-9, 0, 4), busstop=(9.5, 0, 4.5), cafe=(-3.4, 0, 2.6), kiosk=(14, 0, 4), solar=(12, 0, 8), roofbox=(16.5, 0, 8), hvac=(20, 0, 5), parapet=(20, 0, 8))
for m, p in PROPS.items():
    ob = p.finish(); print(m, sum((o.data.calc_loop_triangles() or len(o.data.loop_triangles)) for o in ob), end='  ')
    for o in ob: a = at.get(m, (0, -50, 0)); o.location = (a[0], -a[2], a[1])
print(); bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 0, 0), rotation=(PI / 2, 0, 0)); g = bpy.data.materials.new('w'); g.use_nodes = True; g.node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.35, .33, .3, 1); bpy.context.object.data.materials.append(g); MATS['plaster'].node_tree.nodes['Principled BSDF'].inputs[0].default_value = (.6, .55, .46, 1)
look([], [((-3, 2.4, 13), (-2.5, 4.2, 0), 72), ((-8.6, 6.0, 7), (-3.4, 6.9, 0), 60), ((10, 2.4, 14), (13.5, 3.2, 0), 72), ((4.0, 1.6, 7.6), (-2.5, 1.7, 0), 62)], O, (1300, 760), 40)
