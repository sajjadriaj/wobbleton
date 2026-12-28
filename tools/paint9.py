"""Paints the pictures for the science quest (version 9) into $OUT, with the helpers of paint7.py. Run: OUT=/some/folder python3 tools/paint9.py [name ...]"""
import concurrent.futures as cf, os, re, sys
R = os.path.dirname(os.path.abspath(__file__)); src = open(R + '/paint7.py').read(); names = sys.argv[1:]
exec(compile(src[:src.index('\nJ = dict(')].replace('os.path.abspath(__file__)', repr(R + '/paint7.py')), 'paint7', 'exec'))
REF[:] = [A + 'rafi.png', A + 'friends3.png']
JOY = "The bottom row shows the SAME three characters again, in the same clothes and colours, now cheering with delight, arms up and a big open smile. Every one is a friendly living character with two big round open eyes, a happy slightly open mouth, full body, turned a little to the right, standing. Original characters, not from any film or game."
def three(name, a, b, c_): return six(name, [a, b, c_, 'the first character cheering', 'the second character cheering', 'the third character cheering'], JOY, True)
P = 'No people, no characters, no text, no letters, no numbers. '
J = dict(
 friends9=lambda: three('friends9', 'Juno, a curious inventor girl about seven years old, dark brown skin, two curly hair puffs with orange ties, round yellow goggles pushed up on her forehead, sky blue overalls with many pockets, striped shirt, red boots', 'Cog, a very old kind machine keeper man, light brown skin, fluffy white side hair, bald top, round glasses, long green work coat with brass buttons, an oil can on his belt', 'Tik, a tiny shy robot shaped like a rounded teapot, soft mint and cream metal, big worried eyes, one bent antenna with a small glowing bulb, thin little arms and short legs'),
 friends10=lambda: three('friends10', 'Rumbo, a huge gentle round robot made of soft dark blue and copper metal, small head, giant hands, a round empty glass window in his chest', 'Magna, a cheeky living red horseshoe magnet with silver tips, small arms and legs, mischievous smile, a paper clip stuck to one tip', 'Sprig, a small living seedling with two green leaves on its head, round soft bean body, tiny root feet'),
 sparks=lambda: six('sparks', ['a round living spark of golden sunlight with short rays', 'a round living spark of red with a small swirl, strong little arms', 'a round living spark of clear blue water shaped like a drop', 'a round living spark of green with a leaf on top', 'a round living spark of electric yellow and violet with zigzag edges', 'a round living spark of pink with a curl like a music note'], 'Each one is a small glowing friendly character with two big round open eyes and a happy slightly open mouth, facing the viewer. Same size.', True),
 props5=lambda: six('props5', ['a round hand mirror on a small brass stand', 'a big glass light bulb in a brass socket, unlit', 'a chunky green and copper battery with two poles', 'a big brass lever with a red knob on a wooden base', 'a big shiny brass gear wheel', 'a striped knitted ear warmer headset'], 'Chunky toy objects, easy to recognise.'),
 props6=lambda: six('props6', ['three tiny round dusty footprints of a small robot on a round patch of sand', 'one clear blue ice cube with soft shine', 'one tall golden organ pipe', 'two copper wire ends with a wide gap between them, on a small wooden board', 'a small woolly striped hat with a pompom', 'an empty round clay flower pot with soil'], 'Chunky toy objects, easy to recognise.'),
 **{'bg-' + k: (lambda k=k, d=d: run('bg-' + k, d + ' ' + P + G, [A + 'bg-home.png', A + 'bg-lab.png'])) for k, d in dict(
  engine='Inside a giant wonderful clockwork machine: huge soft brass wheels, copper pipes and round windows at the edges, flat riveted floor, warm lamps.',
  enginedark='Inside a giant clockwork machine that has stopped: huge still brass wheels and copper pipes at the edges, dim blue light, flat riveted floor, quiet and mysterious but not scary.',
  mirrors='A tall round hall of coloured glass and big round mirrors at the edges, soft light beams in the air, flat smooth floor.',
  ramps='A hall with big wooden ramps, ropes, pulleys and a giant seesaw at the edges, flat wooden floor.',
  icepipes='A frozen blue cave of big water pipes with ice, icicles and snow at the edges, flat icy floor.',
  greenhouse='A round glass greenhouse inside a machine, dry brown plants and empty pots at the edges, flat soil floor.',
  wires='A dark violet hall with thick coloured cables, big switches and unlit round lamps at the edges, flat metal floor.',
  organ='A great hall of golden organ pipes of many heights, bells and drums at the edges, flat red carpet floor.').items()},
 **{'bg-mapmachine': lambda: run('bg-mapmachine', 'A wide storybook map seen from above: the inside of a giant round clockwork machine as a landscape, one winding copper path from the lower left to the upper right past six clearly separate places: a glass hall with mirrors, wooden ramps with a seesaw, frozen pipes with snow, a round greenhouse, a violet hall with cables and lamps, golden organ pipes, with one great glowing heart wheel at the upper right end. Wide open spaces between the places. No people, no characters, no text, no letters, no numbers. ' + L, [A + 'bg-mapforest.png', A + 'bg-home.png'])})
if __name__ == '__main__':
    with cf.ThreadPoolExecutor(6) as x:
        for r in x.map(lambda n: J[n](), names or list(J)): print(r, flush=True)
