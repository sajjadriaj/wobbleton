"""Puts many screenshots on one page. Run: python3 tools/sheet.py out.jpg columns width pictures..."""
import sys
from PIL import Image, ImageDraw
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]; ims = [Image.open(f).convert('RGB') for f in fs]; h = int(w * .625); S = Image.new('RGB', (cols * w, -(-len(fs) // cols) * h))
for i, im in enumerate(ims): im = im.resize((w, h), Image.LANCZOS); ImageDraw.Draw(im).text((6, 4), fs[i].split('/')[-1][:-4], fill='black', stroke_width=2, stroke_fill='white'); S.paste(im, (i % cols * w, i // cols * h))
S.save(out, quality=86)
