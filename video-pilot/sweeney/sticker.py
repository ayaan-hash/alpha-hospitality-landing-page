"""Turns the cut-outs in photos/ into paper stickers: stray specks removed, cream outline added. The photo itself is untouched."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
from collections import deque
here = os.path.dirname(os.path.abspath(__file__)); CREAM = (255, 246, 226)
CUT = dict(t02=655, t05=735, b23=715, g19=880)  # rows kept; a panel hides the lower edge in the scene
for k in sys.argv[1:] or ['t01', 't02', 't05', 't06', 't07', 'b23', 'g19']:
    m = Image.open(f'{here}/photos/{k}.webp').convert('RGBA'); m = m.crop((0, 0, m.width, CUT.get(k, m.height)))
    pad = 40; c = Image.new('RGBA', (m.width + 2 * pad, m.height + pad)); c.paste(m, (pad, pad))
    c = c.crop((0, 0, c.width, c.height)); a = c.getchannel('A')
    s = (c.width // 4, c.height // 4)  # find the main shape at quarter size
    core = a.resize(s, Image.BOX).point(lambda v: 255 * (v > 150)).filter(ImageFilter.MinFilter(7)); C = np.array(core) > 0
    lab = np.zeros(C.shape, int); n = 0; best = (0, 0)
    for y, x in zip(*np.where(C)):
        if lab[y, x]: continue
        n += 1; q = deque([(y, x)]); lab[y, x] = n; z = 0
        while q:
            i, j = q.popleft(); z += 1
            for u, v in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= u < C.shape[0] and 0 <= v < C.shape[1] and C[u, v] and not lab[u, v]: lab[u, v] = n; q.append((u, v))
        best = max(best, (z, n))
    keep = Image.fromarray(np.uint8(lab == best[1]) * 255)
    body = keep.filter(ImageFilter.MaxFilter(17 if k == 'g19' else 9)).resize(c.size, Image.BICUBIC).filter(ImageFilter.GaussianBlur(3)).point(lambda v: max(0, min(255, (v - 90) * 3)))
    edge = keep.filter(ImageFilter.MaxFilter(23 if k == 'g19' else 15)).filter(ImageFilter.GaussianBlur(2)).resize(c.size, Image.BICUBIC).filter(ImageFilter.GaussianBlur(3)).point(lambda v: max(0, min(255, (v - 110) * 8)))
    A = Image.fromarray((np.array(a, float) * np.array(body, float) / 255).astype('uint8'))
    if k[0] == 't':  # navy and grey backdrop left between hair and outline: bluish pixels near the edge
        px = np.array(c)[..., :3].astype(int); inner = np.array(keep.filter(ImageFilter.MinFilter(25)).resize(c.size)) > 128
        bg = (px[..., 2] >= px[..., 0] - 4) & (px.max(2) < 215) & ~inner; bg = Image.fromarray(np.uint8(bg) * 255).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5))
        A = Image.fromarray((np.array(A, float) * (1 - np.array(bg, float) / 255)).astype('uint8'))
    c.putalpha(A)
    o = Image.new('RGBA', c.size, CREAM + (0,)); o.putalpha(edge); o.alpha_composite(c); o.save(f'{here}/photos/{k}-s.webp', quality=90); print(k, o.size)
