import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from core import *; import show
O = sys.argv[sys.argv.index('--') + 1]; show.build(); at = dict(postB=(-4.9, 1.1, 0), postR=(4.9, 1.1, 0), ropeB=(-4.65, 1.58, 0), ropeW=(-4.65, 2.04, 0), ropeR=(-4.65, 2.5, 0), ropetie=(0, 1.1, 0), apron=(0, 1.1, .2), stool=(3.6, 0, 1.5), steps=(-5.8, 0, 2), camera=(6.4, 0, 2.5), gloveB=(-.2, 1.4, 5.6), gloveR=(.2, 1.4, 5.6), mover=(-1, 3.2, 2.5), moverB=(0, 3.2, 2.5), array=(-3, 4.5, 1.5), sub=(-3.6, 0, 3), wedge=(-2.2, 0, 3.2), podium=(-1, 0, 3), barrier=(3, 0, -8), ramp=(-4, 0, -6), jersey=(-8, 0, -8))
for m, p in PROPS.items():
    ob = p.finish(); print(m, sum((o.data.calc_loop_triangles() or len(o.data.loop_triangles)) for o in ob), end='  ')
    for o in ob: a = at.get(m, (0, -50, 0)); o.location = (a[0], -a[2], a[1])
print(); look([], [((-1, 2.6, 10), (0, 1.7, 0), 66), ((.75, 1.65, 6.9), (0, 1.38, 5.6), 24), ((0, 3.0, -15), (0, .6, -6), 58), ((-3.8, 1.6, 4.0), (-4.9, 1.9, 0), 46)], O, (1300, 760), 40)
