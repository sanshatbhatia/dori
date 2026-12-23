"""Warm the painted skin and tidy the one-shoulder dupatta's cut edge, so arms, neck and waist match the model's face. Run from the repo root."""
from PIL import Image, ImageFilter
K = (0.895, 0.768, 0.644)
for n in ('skin-texture', 'skin-texture-back', 'arms-stretch', 'arms-stretch-back'):
    im = Image.open(f'public/assets/painted/{n}.png').convert('RGBA')
    if n == 'skin-texture':  # smooth out stray creases at the collar
        im = im.filter(ImageFilter.GaussianBlur(26))
    r, g, b, a = im.split()
    Image.merge('RGBA', [c.point(lambda v, k=k: round(v * k)) for c, k in zip((r, g, b), K)] + [a]).save(f'public/assets/model/{n}.png')
for n in ('dupatta-one-shoulder', 'dupatta-one-shoulder-back'):
    im = Image.open(f'public/assets/painted/{n}.png').convert('RGBA')
    a = im.getchannel('A')
    core = a.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(9))
    px, cx, w = a.load(), core.load(), im.width
    # outer edge of the cloth on each row without hairline slivers, smoothed down the length
    edge = [max((x for x in range(w) if cx[x, y] > 128), default=-1) for y in range(im.height)]
    for y in range(im.height):
        near = sorted(e for e in edge[max(0, y - 8):y + 9] if e >= 0)
        lim = near[len(near) // 2] if near else -1
        for x in range(max(0, lim - 1), w):
            px[x, y] = min(px[x, y], max(0, 255 - 85 * (x - lim + 1)))
    im.putalpha(a)
    im.save(f'public/assets/model/{n}.png')
