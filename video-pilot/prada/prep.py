"""Finishes the cut-outs: puts back clothing and skin the tool dropped (from the same photo), and paints film art off the wall in the Seoul photo."""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'photos'))
K = 1280 / 700
def restore(k, poly, crop=None, gamma=1):
    m = Image.open(f'{k}.webp').convert('RGBA'); a = m.getchannel('A'); p = Image.new('L', m.size, 0)
    ImageDraw.Draw(p).polygon([(x * K, y * K) for x, y in poly], fill=255)
    a = ImageChops.lighter(a, p.filter(ImageFilter.GaussianBlur(2.5)))
    r = Image.open(f'raw/{k}.jpg').convert('RGB').point(lambda v: min(255, int((v / 255) ** gamma * 255))); r.putalpha(a); r.save(f'{k}_f.webp', quality=90)
restore('ebw2', [(0, 612), (90, 592), (200, 564), (250, 545), (485, 538), (560, 552), (700, 566), (700, 880), (0, 880)], gamma=.8)
restore('ebw', [(0, 455), (40, 445), (90, 470), (250, 430), (445, 405), (520, 425), (630, 417), (655, 402), (700, 415), (700, 880), (0, 880)], gamma=.8)
restore('eb25', [(170, 490), (250, 440), (480, 400), (560, 450), (630, 520), (665, 600), (692, 655), (700, 700), (700, 862), (38, 862), (45, 730), (88, 700), (100, 620), (135, 550)])
im = np.array(Image.open('raw/seoul2.jpg').convert('RGB')).astype(float)
mask = np.array(Image.open('seoul2_m.webp').getchannel('A').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5))) / 255.
wall = im.copy(); rng = np.random.default_rng(1)
for x0, y0, x1, y1 in [(516, 18, 792, 345), (952, 60, 1130, 272), (985, 560, 1190, 640)]:
    L = im[y0:y1, x0 - 8:x0 - 2].mean((0, 1)) if x0 > 900 else None
    for y in range(y0, y1):
        l = L if L is not None else im[y, x0 - 9:x0 - 2].mean(0); r = l if L is not None else im[y, x1 + 3:x1 + 10].mean(0)
        if mask[y, min(1279, x1 + 5)] > .1 or mask[y, x0 - 5] > .1: l = r = np.array([206, 200, 222.])
        t = np.linspace(0, 1, x1 - x0)[:, None]; wall[y, x0:x1] = l * (1 - t) + r * t + rng.normal(0, 1.2, (x1 - x0, 1))
sm = np.array(Image.fromarray(wall.clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))).astype(float); z = np.zeros(mask.shape)
for x0, y0, x1, y1 in [(516, 18, 792, 345), (952, 60, 1130, 272), (985, 560, 1190, 640)]: z[y0:y1, x0:x1] = 1
z = np.array(Image.fromarray((z * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(4)))[..., None] / 255.
bg = wall * (1 - z) + sm * z; m = mask[..., None]
o = im * m + bg * (1 - m); Image.fromarray(o.clip(0, 255).astype(np.uint8)).save('seoul2.jpg', quality=92)
for k in ('ms16', 'ms16b'):  # drop stray single hairs outside the hairline, which made the paper edge spiky
    m = Image.open(f'{k}.webp').convert('RGBA'); a = np.array(m.getchannel('A')).astype(float); b = np.array(m.getchannel('A').filter(ImageFilter.GaussianBlur(11))).astype(float)
    m.putalpha(Image.fromarray((a * np.clip((b - 105) / 40, 0, 1)).astype(np.uint8))); m.save(f'{k}_f.webp', quality=90)
