import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from core import *; import rides
O = sys.argv[sys.argv.index('--') + 1]; rides.build(); at = dict(cannon=(0, 0, 0), chopper=(5.5, 1.5, 0), blades=(5.5, 2.95, 0), tailrotor=(5.5, 2.45, -5.3), bike=(-3, 0, 2), scooter=(-4, 0, 2))
for m, p in PROPS.items():
    ob = p.finish(); print(m, sum((o.data.calc_loop_triangles() or len(o.data.loop_triangles)) for o in ob))
    for o in ob: a = at[m]; o.location = (a[0], -a[2], a[1])
look([], [((-4.6, 2.6, 8.4), (.2, 1.4, 0), 50), ((12, 3.2, 8), (4.6, 1.6, -1), 50), ((-5.4, 1.3, 4.6), (-3.4, .55, 2), 40)], O, (1300, 760), 36)
