import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from core import *; import cars
O, n = sys.argv[sys.argv.index('--') + 1:][:2]; cars.fleet(); MATS['paint'].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.7, .3, .02, 1)
for i, (m, p) in enumerate(PROPS.items()):
    ob = p.finish(); print(m, sum(len(o.data.loop_triangles) or (o.data.calc_loop_triangles() or len(o.data.loop_triangles)) for o in ob))
    for o in ob: o.location.x += (i - 1.5) * 2.7
look([], [((-3.4, 2.0, 7.2), (-.3, .6, 0), 62), ((3.4, 2.2, -7.2), (.3, .6, 0), 62), ((-7.6, 1.3, 4.2), (-3.9, .75, .1), 34)], O, (1500, 760), 40)
