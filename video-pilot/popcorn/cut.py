"""Cuts the flying kernels and the box out of Pexels photo 35623662 (photos/raw/big.jpg)."""
import os, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'photos'))
im = Image.open('raw/big.jpg').convert('RGB'); k = im.width / 1500; a = np.asarray(im).astype(float); print(im.size)
def mask(x0, y0, x1, y1):  # popcorn is bright and not orange: the blue channel separates it from the glow
    b = nd.gaussian_filter(a[y0:y1, x0:x1, 2], 2); m = nd.binary_fill_holes(nd.binary_closing(b > 78, iterations=6)); return nd.binary_opening(m, iterations=5)
def save(m, box, name, size):
    al = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.6)); c = im.crop(box).convert('RGBA'); c.putalpha(al); c = c.crop(al.getbbox()); c.thumbnail(size, Image.LANCZOS); c.save(name, quality=88); return c
spots = [(660,668),(840,745),(324,838),(460,840),(1112,885),(248,978),(492,990),(628,975),(868,990),(960,990),(320,1046),(672,1110),(762,1138),(1014,1093),(1165,1077),(178,1142),(260,1280),(438,1282),(540,1262),(1036,1242),(1108,1322),(952,1358),(360,1365),(420,1416),(1040,1467),(1176,1465),(278,1507)]
cs = []
for x, y in spots:
    r = 62; b = [int((x - r) * k), int((y - r) * k), int((x + r) * k), int((y + r) * k)]; m = mask(*b); lab, n = nd.label(m)
    if not n: continue
    i = 1 + int(np.argmax(nd.sum(m, lab, range(1, n + 1)))); m = lab == i
    if m[0].any() or m[-1].any() or m[:, 0].any() or m[:, -1].any(): print('touches edge', x, y); continue
    cs.append((m, b))
S = 260; sheet = Image.new('RGBA', (S * 6, S * 4))
for n, (m, b) in enumerate(cs[:24]):
    c = save(m, b, '/tmp/k.png', (S - 12, S - 12)); sheet.paste(c, (n % 6 * S + (S - c.width) // 2, n // 6 * S + (S - c.height) // 2))
sheet.save('kernels.webp', quality=88); print(len(cs), 'kernels')
b = [int(v * k) for v in (478, 1345, 1062, 2112)]; m = mask(*b); d = Image.new('L', (b[2] - b[0], b[3] - b[1]))
P = [(496,1562),(566,1552),(1022,1556),(983,2064),(972,2090),(585,2097),(541,2076),(532,2030)]; ImageDraw.Draw(d).polygon([((x - 478) * k, (y - 1345) * k) for x, y in P], fill=255); p = np.asarray(d) > 0
yy = np.arange(m.shape[0])[:, None] / k + 1345; m = p | (m & (yy < 1600)); lab, n = nd.label(m); m = lab == 1 + int(np.argmax(nd.sum(m, lab, range(1, n + 1))))
print('box', save(m, b, 'box.webp', (1000, 1400)).size)
