"""blender -b --factory-startup -P tools/blender/build.py   -> public/props*.bin, src/gfx/props.json, tools/blender/props.blend"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from core import *; import cars, rides, city, show
t = time.time(); cars.fleet(); rides.build(); city.build(); show.build(); ps = list(PROPS.values()); [p.finish() for p in ps]; print('modelled', round(time.time() - t), 's', flush=True); bake(ps, 128); print('baked', round(time.time() - t), 's', flush=True)
save(); x = 0
for p in ps:  # lay everything out in a row for the source file
    w = max(max(abs(c[0]) for c in o.bound_box) for o in p.objs); x += w + .6
    for o in p.objs: o.location.x += x; o.hide_render = False
    x += w
for o in list(bpy.data.objects):
    if not any(o in p.objs for p in ps): bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'props.blend'), compress=True); print('done', round(time.time() - t), 's')
