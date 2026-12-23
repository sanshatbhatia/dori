// Illustrations shared by the website and the film, as SVG strings. Origin: bottom centre, on the ground.
export const C = {deep: '#0B2418', green: '#174D33', leaf: '#2A6A49', sage: '#7F9F89', mist: '#EFF4F0', cream: '#F6EFE0', gold: '#D9BC6E', pale: '#E8D595', ink: '#0A1510'};

/** One tassel hanging from 0,0; about 96 tall */
export const tassel = (c = C.pale, d = C.gold) => `<g><circle cy="7" r="6.5" fill="${d}"/><path d="M-10 16 Q0 8 10 16 L12 30 Q0 36 -12 30Z" fill="${c}"/><path d="M-12 31 Q0 37 12 31" stroke="${d}" stroke-width="4" fill="none"/><path d="M-11 36 Q-19 66 -20 92 Q-14 88 -11 95 Q-6 89 -2 97 Q3 89 8 95 Q13 88 20 92 Q19 66 11 36 Q0 40 -11 36Z" fill="${c}"/><path d="M-7 42 L-12 88 M-2 43 L-3 90 M3 43 L5 90 M8 42 L14 87" stroke="${d}" stroke-width="1.6" fill="none"/></g>`;

const defs = `<defs>
<linearGradient id="s-leaf" x1="0" x2="1"><stop stop-color="#123F2A"/><stop offset=".5" stop-color="#1F5C3E"/><stop offset="1" stop-color="#123F2A"/></linearGradient>
<linearGradient id="s-warm" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F9EFD3"/><stop offset="1" stop-color="#E9D39A"/></linearGradient>
<linearGradient id="s-iron" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2F4A3C"/><stop offset=".25" stop-color="#14261C"/><stop offset="1" stop-color="#08110C"/></linearGradient>
<linearGradient id="s-brass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F6E7B8"/><stop offset=".5" stop-color="#D3B25F"/><stop offset="1" stop-color="#9C7A32"/></linearGradient>
<linearGradient id="s-wood" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#A9825A"/><stop offset="1" stop-color="#7C5A3A"/></linearGradient>
<linearGradient id="s-cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FBF6EA"/><stop offset="1" stop-color="#DCCFB2"/></linearGradient>
<linearGradient id="s-sage" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#94B29D"/><stop offset="1" stop-color="#5F826C"/></linearGradient>
</defs>`;
export const sceneDefs = defs;

/** An arched double door with a tassel garland; `.leafL` and `.leafR` swing open (see openDoor) */
export const door = (id: string) => {
  const arch = 'M-200 0 V-540 A200 200 0 0 1 200 -540 V0 Z';
  const leaf = (s: 1 | -1) => `<g class="${s < 0 ? 'leafL' : 'leafR'}"><rect x="${s < 0 ? -200 : 0}" y="-745" width="200" height="745" fill="url(#s-leaf)"/>
    ${[[-520, 200], [-290, 260]].map(([y, h]) => `<rect x="${s < 0 ? -168 : 32}" y="${y}" width="136" height="${h - 20}" rx="4" fill="#0F3524" stroke="#3B7A59" stroke-width="3"/><path d="M${s < 0 ? -100 : 100} ${y + 22} l44 ${(h - 64) / 2} l-44 ${(h - 64) / 2} l-44 ${-(h - 64) / 2}Z" fill="none" stroke="${C.gold}" stroke-width="2.5" opacity=".75"/>`).join('')}
    <path d="M${s < 0 ? -168 : 168} -545 A168 168 0 0 ${s < 0 ? 1 : 0} ${s * 32} -700 V-545Z" fill="#0F3524" stroke="#3B7A59" stroke-width="3"/>
    <circle cx="${s * 20}" cy="-330" r="11" fill="url(#s-brass)"/><path d="M${s * 20} -318 a15 17 0 1 0 .1 0" fill="none" stroke="url(#s-brass)" stroke-width="5" transform="translate(0 0)"/></g>`;
  const n = 9;
  const garland = Array.from({length: n}, (_, i) => {
    const a = Math.PI - (Math.PI * (i + 0.5)) / n;
    return `<g transform="translate(${(214 * Math.cos(a)).toFixed(1)} ${(-540 - 214 * Math.sin(a)).toFixed(1)}) scale(.62)">${tassel()}</g>`;
  }).join('');
  return `<clipPath id="${id}-c"><path d="${arch}"/></clipPath>
  <path d="M-262 0 V-540 A262 262 0 0 1 262 -540 V0Z" fill="#DCE6DF"/><path d="M-262 0 V-540 A262 262 0 0 1 262 -540 V0" fill="none" stroke="#B9CBBF" stroke-width="3"/>
  <path d="M-222 0 V-540 A222 222 0 0 1 222 -540 V0Z" fill="${C.deep}"/>
  <g clip-path="url(#${id}-c)"><rect x="-200" y="-745" width="400" height="745" fill="url(#s-warm)"/><path d="M-200 -90 H200 V0 H-200Z" fill="#D8BC7C"/><ellipse cx="0" cy="-430" rx="170" ry="250" fill="#fff" opacity=".45"/><path d="M0 -745 V-640" stroke="#9C7A32" stroke-width="3"/><path d="M-26 -640 h52 l12 46 h-76Z" fill="url(#s-brass)"/>${leaf(-1)}${leaf(1)}</g>
  <path d="M-214 -540 A214 214 0 0 1 214 -540" fill="none" stroke="${C.gold}" stroke-width="4"/>${garland}
  <path d="M-290 0 H290 V-16 H-290Z" fill="#C9D6CD"/>`;
};
export const openDoor = (root: ParentNode, o: number) => {
  root.querySelector('.leafL')?.setAttribute('transform', `translate(-200 0) scale(${1 - 0.84 * o} 1) translate(200 0)`);
  root.querySelector('.leafR')?.setAttribute('transform', `translate(200 0) scale(${1 - 0.84 * o} 1) translate(-200 0)`);
};

/** The pickup bag: cloth, closed by a gold drawstring. `tag` is written on its label. */
export const bag = (tag = 'Your fabric') => `<ellipse cx="0" cy="2" rx="190" ry="16" fill="#000" opacity=".16"/>
<path d="M-128 -300 C-186 -210 -196 -70 -168 -8 Q0 14 168 -8 C196 -70 186 -210 128 -300 Q0 -276 -128 -300Z" fill="url(#s-cloth)"/>
<path d="M128 -300 C186 -210 196 -70 168 -8 Q130 -2 96 0 C140 -90 130 -210 84 -292Z" fill="#B9A67E" opacity=".35"/>
<path d="M-128 -300 C-150 -340 -140 -372 -118 -392 Q-92 -374 -66 -394 Q-34 -374 0 -396 Q34 -374 66 -394 Q92 -374 118 -392 C140 -372 150 -340 128 -300 Q0 -270 -128 -300Z" fill="#EFE5CC"/>
<path d="M-96 -304 Q-104 -350 -92 -376 M-46 -292 Q-52 -340 -44 -380 M0 -288 V-384 M46 -292 Q52 -340 44 -380 M96 -304 Q104 -350 92 -376 M-90 -280 Q-110 -200 -108 -130 M-30 -274 Q-36 -210 -30 -170 M62 -276 Q84 -200 78 -140" stroke="#BFAE86" stroke-width="3" fill="none"/>
<path d="M-131 -300 Q0 -270 131 -300" stroke="url(#s-brass)" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M20 -284 C34 -240 14 -226 26 -196 M26 -284 C66 -250 58 -232 74 -206" stroke="url(#s-brass)" stroke-width="6" fill="none"/>
<g transform="translate(26 -200)">${tassel()}</g><g transform="translate(74 -210) rotate(-6)">${tassel()}</g>
<g transform="rotate(-4 -70 -120)"><rect x="-140" y="-166" width="132" height="84" rx="6" fill="${C.green}"/><circle cx="-128" cy="-154" r="4" fill="${C.cream}"/><text x="-74" y="-124" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="34" fill="#fff">Dori</text><text x="-74" y="-100" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="14" fill="#fff">${tag}</text></g>`;

/** Folded cloth, one piece per colour, bottom first */
export const fabric = () => {
  const one = (y: number, f: string, edge: string, w: number) => `<g transform="translate(0 ${y})"><path d="M${-w} -4 Q${-w - 16} -30 ${-w} -56 H${w - 10} Q${w + 12} -56 ${w + 12} -30 Q${w + 12} -4 ${w - 10} -4Z" fill="${f}"/><path d="M${-w} -18 H${w + 4} M${-w - 4} -32 H${w + 10} M${-w} -44 H${w + 4}" stroke="#000" stroke-opacity=".12" stroke-width="2.5"/><path d="M${-w} -8 H${w - 4}" stroke="${edge}" stroke-width="6"/></g>`;
  return `<ellipse cx="0" cy="2" rx="200" ry="14" fill="#000" opacity=".16"/>${one(0, 'url(#s-sage)', C.gold, 170)}${one(-54, 'url(#s-cloth)', C.gold, 158)}${one(-108, C.green, C.pale, 164)}`;
};

/** A hand-crank sewing machine on its wooden base. `.wheel` turns and `.needle` moves. */
export const machine = () => `<ellipse cx="0" cy="4" rx="350" ry="18" fill="#000" opacity=".18"/>
<path d="M-320 -52 H320 V0 H-320Z" fill="url(#s-wood)"/><path d="M-320 -52 H320" stroke="#D0AC80" stroke-width="5"/><path d="M-290 -26 H290" stroke="#5F4329" stroke-width="2" opacity=".5"/>
<path d="M-286 -54 Q-290 -84 -262 -84 H256 Q284 -84 280 -54Z" fill="url(#s-iron)"/><path d="M-262 -74 H252" stroke="url(#s-brass)" stroke-width="3"/>
<path d="M120 -84 C126 -150 128 -210 112 -238 C96 -262 40 -258 -20 -262 C-90 -266 -140 -262 -152 -250 C-162 -240 -162 -190 -164 -158 H-222 C-228 -230 -232 -300 -206 -326 C-180 -350 40 -348 130 -344 C206 -340 226 -290 226 -210 C226 -150 232 -110 240 -84Z" fill="url(#s-iron)"/>
<path d="M-196 -318 C-150 -336 60 -332 128 -328 C176 -324 200 -300 206 -262" stroke="#5E8A72" stroke-width="4" fill="none" opacity=".7"/>
<text x="-24" y="-284" text-anchor="middle" font-family="Cormorant Garamond" font-weight="600" font-size="58" fill="${C.pale}">Dori</text>
<path d="M-160 -300 c20 -18 40 14 58 -4 M52 -300 c20 -18 40 14 58 -4 M168 -240 c-16 24 16 40 0 68 c-14 22 14 36 4 58" stroke="url(#s-brass)" stroke-width="4" fill="none" stroke-linecap="round"/>
<g class="needle"><path d="M-194 -160 V-104" stroke="#D9DEDA" stroke-width="9"/><path d="M-194 -112 V-80" stroke="#F4F6F4" stroke-width="4"/></g><path d="M-222 -92 H-166 L-176 -100 H-212Z" fill="#D9DEDA"/>
<circle cx="-222" cy="-250" r="11" fill="url(#s-brass)"/>
<path d="M-60 -346 V-398" stroke="url(#s-brass)" stroke-width="6"/><rect x="-86" y="-398" width="52" height="8" rx="3" fill="#7C5A3A"/><path d="M-82 -390 H-38 L-42 -352 H-78Z" fill="${C.gold}"/><path d="M-80 -382 H-40 M-79 -374 H-41 M-78 -366 H-42 M-78 -358 H-42" stroke="#9C7A32" stroke-width="2"/>
<path class="feed" d="M-80 -372 C-150 -400 -200 -380 -222 -262 L-194 -156 V-84" stroke="${C.gold}" stroke-width="3" fill="none"/>
<g class="wheel" style="transform-origin:262px -240px"><circle cx="262" cy="-240" r="78" fill="none" stroke="url(#s-iron)" stroke-width="18"/><circle cx="262" cy="-240" r="78" fill="none" stroke="#5E8A72" stroke-width="2" opacity=".6"/>${[0, 60, 120].map((a) => `<path d="M194 -240 H330" stroke="#14261C" stroke-width="10" transform="rotate(${a} 262 -240)"/>`).join('')}<circle cx="262" cy="-240" r="18" fill="url(#s-brass)"/><circle cx="262" cy="-296" r="11" fill="url(#s-brass)"/></g>`;

/** Cloth lying under the needle, running off to the left with a line of stitches */
export const seam = () => `<path d="M-560 -40 C-480 -92 -420 -58 -340 -78 C-280 -92 -200 -86 -120 -84 L-120 -72 C-240 -70 -300 -52 -350 -30 C-420 6 -500 -6 -560 2Z" fill="url(#s-sage)"/><path d="M-560 -14 C-480 -46 -420 -22 -344 -52 C-290 -72 -240 -80 -194 -80" stroke="${C.pale}" stroke-width="4" stroke-dasharray="13 9" fill="none"/>`;
