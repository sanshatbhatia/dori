"""Tidy the one-shoulder dupatta paintings (run once on the extracted artwork).

- smooths the ragged outer edge and removes the smudge at the elbow in the back view
- removes scraps of skirt left below the gold hem
- eases the lower end inwards so the hem stays inside the stage instead of being cut off by its edge
"""
import sys
import numpy as np
from PIL import Image

STAGE_RIGHT = 451.0  # stage units; the stage is 460 wide


def clean(path, x0, w, edge_from, scrap_from, bottom, smudge=None):
    im = np.asarray(Image.open(path).convert('RGBA')).astype(float)
    h, pw = im.shape[:2]
    s = pw / w  # pixels per stage unit
    a = im[..., 3]
    rgb = im[..., :3]
    # scraps of green skirt under the hem
    yy, xx = np.mgrid[0:h, 0:pw]
    green = (rgb[..., 1] > rgb[..., 0] + 4) & (rgb.mean(-1) < 170) & (yy > scrap_from)
    a[green] = 0
    a[bottom:] = 0
    # the outer edge: a robust smooth curve through the rightmost solid pixel of each row
    rows = np.arange(edge_from, scrap_from)
    right = np.array([np.max(np.nonzero(a[y] > 120)[0], initial=0) for y in rows], float)
    ok = right > 0
    if smudge:
        ok &= (rows < smudge[0]) | (rows > smudge[1])
    for _ in range(6):
        fit = np.poly1d(np.polyfit(rows[ok], right[ok], 5))
        ok &= np.abs(right - fit(rows)) < 6
    edge = fit(np.arange(h))
    for y in rows:
        if smudge and smudge[0] <= y <= smudge[1]:
            # rebuild the smudged cloth from the clean cloth just below, following the edge
            src = smudge[1] + 4 + (smudge[1] - y) // 3
            dx = int(round(edge[y] - edge[src]))
            lo = int(edge[y] - smudge[2])
            for x in range(max(lo, 0), min(int(edge[y]) + 1, pw)):
                q = x - dx
                if 0 <= q < pw:
                    t = min(1.0, (x - lo) / 14) * min(1.0, (y - smudge[0]) / 55)
                    im[y, x] = im[y, x] * (1 - t) + im[src, q] * t
        a[y] *= np.clip(edge[y] - np.arange(pw) + 0.5, 0, 1)
    # drop specks that are not joined to the cloth
    from scipy import ndimage as nd
    lab, n = nd.label(a > 12)
    if n > 1:
        size = nd.sum(np.ones_like(a), lab, range(1, n + 1))
        a[(lab != 1 + int(np.argmax(size))) & (lab > 0)] = 0
    # close pinholes in the cloth
    solid = a > 90
    holes, n = nd.label(nd.binary_fill_holes(solid) & ~solid)
    for i in range(1, n + 1):
        m = holes == i
        if m.sum() < 160:
            ring = nd.binary_dilation(m, iterations=4) & solid
            im[m] = np.median(im[ring], axis=0)
    # ease the lower end inwards
    over = (np.max(np.nonzero(a.max(0) > 40)[0]) / s + x0 - STAGE_RIGHT) * s
    out = np.zeros_like(im)
    y1 = h * 0.38
    for y in range(h):
        t = max(0.0, (y - y1) / (h - y1))
        shift = max(0.0, over) * t ** 1.3
        src = np.arange(pw) + shift
        al = im[y, :, 3]
        na = np.interp(src, np.arange(pw), al, right=0)
        out[y, :, 3] = na
        for c in range(3):
            out[y, :, c] = np.where(na > 0, np.interp(src, np.arange(pw), im[y, :, c] * al, right=0) / np.maximum(na, 1e-6), 0)
    Image.fromarray(np.clip(out, 0, 255).astype('uint8'), 'RGBA').save(path, optimize=True)
    print(path, 'eased in by', round(max(0, over) / s, 1))


root = sys.argv[1] if len(sys.argv) > 1 else 'public/assets/painted'
clean(f'{root}/dupatta-one-shoulder.png', 261.0, 228.7, 380, 1335, 1349)
clean(f'{root}/dupatta-one-shoulder-back.png', 279.3, 185.9, 120, 1262, 1284, smudge=(235, 450, 60))
