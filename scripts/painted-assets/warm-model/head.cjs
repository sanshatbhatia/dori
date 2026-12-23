// The model's head for the website, drawn as vector art. Same frames as dori-face.png (414x948) and
// painted/head-back.png (318x876), so the pictures drop into the Studio stage unchanged.
const SK = {hi: '#EFC7A2', base: '#DEAC84', mid: '#CF9670', low: '#B97C58', deep: '#8F5638'};
const flower = (x, y, r, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})">${[0, 72, 144, 216, 288].map((k) => `<ellipse cy="${-r * 0.62}" rx="${r * 0.42}" ry="${r * 0.62}" fill="#FFFDF6" stroke="#D9D2BD" stroke-width=".7" transform="rotate(${k})"/>`).join('')}<circle r="${r * 0.22}" fill="#E8D08A"/></g>`;
const defs = `<defs>
<linearGradient id="fc" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${SK.hi}"/><stop offset=".5" stop-color="${SK.base}"/><stop offset="1" stop-color="${SK.mid}"/></linearGradient>
<linearGradient id="nk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${SK.low}"/><stop offset=".55" stop-color="${SK.mid}"/><stop offset="1" stop-color="${SK.base}"/></linearGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="nm"><rect x="60" y="300" width="160" height="78" fill="url(#fade)"/></mask>
<radialGradient id="hr" cx=".38" cy=".2" r=".95"><stop stop-color="#5A4036"/><stop offset=".4" stop-color="#33231E"/><stop offset="1" stop-color="#1B120F"/></radialGradient>
<linearGradient id="pl" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#1E1411"/><stop offset=".55" stop-color="#4A342B"/><stop offset="1" stop-color="#291B16"/></linearGradient>
<radialGradient id="bl"><stop stop-color="#D4705F" stop-opacity=".3"/><stop offset="1" stop-color="#D4705F" stop-opacity="0"/></radialGradient>
<linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F6E3A8"/><stop offset=".5" stop-color="#D9B65C"/><stop offset="1" stop-color="#9F7A2C"/></linearGradient>
<clipPath id="fp"><path d="M57 180 C55 228 63 268 88 303 C104 325 121 340 136 340 C151 340 168 325 184 303 C209 268 217 228 215 180 C214 116 178 78 136 78 C94 78 58 116 57 180Z"/></clipPath></defs>`;
const jhumka = (x, y) => `<g transform="translate(${x} ${y})"><circle r="6.5" fill="url(#gd)"/><circle r="2.4" fill="#174D33"/><path d="M0 6 V13" stroke="#C79F43" stroke-width="2.5"/><path d="M-12 30 C-12 18 -6 12 0 12 C6 12 12 18 12 30Z" fill="url(#gd)"/><path d="M-13 30 H13" stroke="#9F7A2C" stroke-width="2.5"/>${[-10, -5, 0, 5, 10].map((k) => `<circle cx="${k}" cy="35" r="2.5" fill="#F3DFA0"/>`).join('')}</g>`;
// a plait along a cubic curve, narrowing to a gold tassel
const plait = (P, r0, r1, n, tassel) => {
  const at = (t) => [0, 1].map((k) => (1 - t) ** 3 * P[0][k] + 3 * (1 - t) ** 2 * t * P[1][k] + 3 * (1 - t) * t * t * P[2][k] + t ** 3 * P[3][k]);
  const ang = (t) => { const a = at(Math.max(0, t - 0.01)), b = at(Math.min(1, t + 0.01)); return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI - 90; };
  let o = '';
  for (let i = n; i >= 0; i--) {
    const t = i / n, r = r0 + (r1 - r0) * t, [x, y] = at(t);
    for (const s of i % 2 ? [1, -1] : [-1, 1]) o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang(t).toFixed(1)}) scale(${s} 1)"><path d="M${-r * 0.2} ${r * 0.95} C${r * 0.35} ${r * 0.75} ${r * 1.12} ${r * 0.1} ${r * 0.98} ${-r * 0.55} C${r * 0.6} ${-r * 0.85} ${-r * 0.2} ${-r * 0.1} ${-r * 0.2} ${r * 0.95}Z" fill="url(#pl)" stroke="#150D0A" stroke-width="1.6"/><path d="M${r * 0.02} ${r * 0.6} C${r * 0.35} ${r * 0.35} ${r * 0.72} ${r * 0.02} ${r * 0.8} ${-r * 0.42} M${r * 0.0} ${r * 0.3} C${r * 0.2} ${r * 0.1} ${r * 0.45} ${-r * 0.15} ${r * 0.58} ${-r * 0.48}" stroke="#80604F" stroke-width="1.7" fill="none" opacity=".55" stroke-linecap="round"/></g>`;
  }
  const [x, y] = at(1);
  if (tassel) o += `<g transform="translate(${x} ${y + r1}) rotate(${ang(1)})"><path d="M-9 8 C-16 34 -17 56 -14 74 Q0 80 14 74 C17 56 16 34 9 8Z" fill="url(#gd)"/><path d="M-6 18 L-9 74 M0 18 V76 M6 18 L9 74" stroke="#9F7A2C" stroke-width="1.6" opacity=".7"/><rect x="-10" y="2" width="20" height="9" rx="3" fill="#174D33"/><circle cy="-3" r="9" fill="url(#gd)"/></g>`;
  return {svg: o, at};
};
const eyes = {
  // looking gently down
  down: (s) => `<g transform="translate(${136 + s * 37} 212) scale(${s} 1)">
    <path d="M-20 0 Q-2 -17 21 -5 Q8 10 -8 9 Q-16 7 -20 0Z" fill="${SK.mid}" opacity=".6"/><path d="M-19 -3 Q0 -16 21 -7" stroke="${SK.deep}" stroke-width="1.6" fill="none" opacity=".6"/>
    <path d="M-20 1 Q-4 13 10 8 Q18 5 25 -4 Q17 1 9 4 Q-5 8 -20 1Z" fill="#2A1914"/>${[[2, 9.5, 4, 15], [8, 8.5, 12, 14], [14, 6, 19, 10.5]].map(([a, b, c, d]) => `<path d="M${a} ${b} Q${(a + c) / 2 + 0.6} ${(b + d) / 2 + 1.4} ${c} ${d}" stroke="#2A1914" stroke-width="1.7" fill="none" stroke-linecap="round"/>`).join('')}</g>`,
};
const side = plait([[186, 318], [300, 380], [352, 560], [282, 800]], 34, 22, 26, true);
const front = (eye) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 414 948" width="414" height="948">${defs}
${side.svg}${[0.0, 0.035, 0.07, 0.105, 0.14].map((t, i) => { const [x, y] = side.at(t); return flower(x + 16, y - 2, 12, i * 33) + flower(x - 6, y + 9, 11, i * 21); }).join('')}
<g mask="url(#nm)"><path d="M84 284 C84 326 82 350 76 380 H196 C190 350 188 326 188 284Z" fill="url(#nk)"/><path d="M84 306 Q136 372 188 306 V334 Q138 384 84 334Z" fill="${SK.deep}" opacity=".22"/></g>
${[1, -1].map((s) => `<g transform="translate(136 0) scale(${s} 1)"><path d="M76 196 C88 186 95 198 92 214 C90 230 84 244 76 242Z" fill="${SK.mid}"/><path d="M80 204 C88 200 88 216 82 230" stroke="${SK.low}" stroke-width="2" fill="none"/></g>`).join('')}
<g clip-path="url(#fp)"><rect x="40" y="70" width="190" height="280" fill="url(#fc)"/><path d="M215 170 C217 240 200 300 136 342 L240 350 V160Z" fill="${SK.low}" opacity=".2"/><path d="M50 60 H222 V190 C206 150 178 112 136 100 C94 112 66 150 50 190Z" fill="${SK.deep}" opacity=".22"/>
<ellipse cx="86" cy="250" rx="30" ry="22" fill="url(#bl)"/><ellipse cx="186" cy="250" rx="30" ry="22" fill="url(#bl)"/><ellipse cx="136" cy="330" rx="22" ry="8" fill="${SK.hi}" opacity=".35"/></g>
${[1, -1].map((s) => `<path transform="translate(136 0) scale(${s} 1)" d="M15 187 Q34 172 63 184 Q36 179 17 193 Q13 192 15 187Z" fill="#3A2620" opacity=".9"/>`).join('')}
${eyes[eye](1)}${eyes[eye](-1)}
<path d="M129 206 Q126 238 122 252" stroke="${SK.low}" stroke-width="2.2" fill="none" opacity=".35" stroke-linecap="round"/><path d="M139 200 Q141 232 139 250" stroke="#F8DDBF" stroke-width="5" opacity=".55" fill="none" stroke-linecap="round"/>
<path d="M121 257 Q124 264 131 262 Q136 266 141 262 Q148 264 151 257" stroke="${SK.deep}" stroke-width="2.3" fill="none" stroke-linecap="round" opacity=".75"/>
<path d="M109 284 Q124 280 131 281.500 Q136 284 141 281.500 Q148 280 163 284 Q148 291 136 291 Q124 291 109 284Z" fill="#A9504A"/><path d="M109 284 Q124 291 136 291 Q148 291 163 284 Q150 305 136 305 Q122 305 109 284Z" fill="#C4675D"/><path d="M125 297 Q136 301 147 297" stroke="#E79A8C" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/><path d="M106 281.500 Q111 287 124 290 Q136 291.500 148 290 Q161 287 166 281.500" stroke="#7E332F" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M125 313 Q136 317 147 313" stroke="${SK.low}" stroke-width="2" opacity=".5" fill="none" stroke-linecap="round"/>
<path d="M136 34 C78 28 38 78 41 160 C41 186 44 208 52 222 C58 220 62 212 62 200 C64 172 92 142 136 116 C180 142 208 172 210 200 C210 212 214 220 220 222 C228 208 231 186 231 160 C234 78 194 28 136 34Z" fill="url(#hr)"/>
${[1, -1].map((s) => `<g transform="translate(136 0) scale(${s} 1)" fill="none" stroke="#7A5849" stroke-linecap="round"><path d="M6 60 C46 74 74 116 84 186" stroke-width="3.500" opacity=".5"/><path d="M12 46 C58 58 84 104 89 170" stroke-width="2" opacity=".45"/><path d="M4 76 C38 94 66 130 77 186" stroke-width="1.6" opacity=".4"/><path d="M75 196 C74 222 80 240 74 262" stroke="#2A1914" stroke-width="1.8" opacity=".75"/></g>`).join('')}
<path d="M136 36 V116" stroke="${SK.mid}" stroke-width="2.4"/><path d="M136 38 V118" stroke="url(#gd)" stroke-width="2.6" stroke-dasharray="3.500 2"/><g transform="translate(0 22)"><path d="M136 94 C126 100 125 112 136 120 C147 112 146 100 136 94Z" fill="url(#gd)"/><circle cx="136" cy="107" r="4" fill="#174D33"/><circle cx="136" cy="125" r="3.200" fill="#F3DFA0"/></g>
<circle cx="136" cy="176" r="4" fill="#8E2F2B"/>
${jhumka(51, 246)}${jhumka(221, 246)}</svg>`;
// back of the head: neck centred where the stage's neck is
const cx = 118.500;
const nape = plait([[cx + 4, 226], [cx + 30, 290], [cx + 100, 318], [cx + 172, 372]], 31, 25, 8, false);
const back = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 318 876" width="318" height="876">${defs}
<mask id="bm"><rect x="40" y="170" width="160" height="170" fill="url(#fade)"/></mask><g mask="url(#bm)"><path d="M${cx - 50} 180 C${cx - 50} 290 ${cx - 50} 320 ${cx - 54} 350 H${cx + 54} C${cx + 50} 320 ${cx + 50} 290 ${cx + 50} 180Z" fill="url(#nk)"/></g>
${[1, -1].map((s) => `<g transform="translate(${cx} 0) scale(${s} 1)"><path d="M80 160 C95 150 100 166 95 182 C92 196 86 206 78 204Z" fill="${SK.mid}"/></g>`).join('')}
<path d="M${cx} 0 C${cx - 66} -2 ${cx - 97} 52 ${cx - 94} 130 C${cx - 92} 190 ${cx - 68} 236 ${cx} 246 C${cx + 68} 236 ${cx + 92} 190 ${cx + 94} 130 C${cx + 97} 52 ${cx + 66} -2 ${cx} 0Z" fill="url(#hr)"/>
${[1, -1].map((s) => `<g transform="translate(${cx} 0) scale(${s} 1)" fill="none" stroke="#7A5849" stroke-linecap="round"><path d="M4 22 C54 40 78 100 40 188" stroke-width="3.500" opacity=".45"/><path d="M8 8 C74 26 96 116 54 196" stroke-width="2.200" opacity=".4"/><path d="M3 44 C34 70 46 120 24 176" stroke-width="2" opacity=".35"/></g>`).join('')}
<path d="M${cx} 2 V150" stroke="#120B09" stroke-width="1.800" opacity=".7"/>
${nape.svg}${Array.from({length: 11}, (_, i) => { const a = Math.PI * (0.92 - (i / 10) * 0.84); return flower((cx + 6 + 48 * Math.cos(a)).toFixed(1), (206 + 34 * Math.sin(a)).toFixed(1), 11.5, i * 31); }).join('')}
${jhumka(cx - 90, 206)}${jhumka(cx + 90, 206)}</svg>`;
module.exports = {front, back, SK};
if (require.main === module) (async () => {
  const {chromium} = require('playwright'), out = process.argv[2], b = await chromium.launch();
  for (const [n, svg, w, h] of [['face', front('down'), 414, 948], ['head-back', back, 318, 876]]) {
    const p = await b.newPage({viewport: {width: w, height: h}, deviceScaleFactor: 2});
    await p.setContent(`<style>*{margin:0}svg{display:block}</style>${svg}`);
    await p.screenshot({path: `${out}/${n}.png`, omitBackground: true});
  }
  await b.close();
})();
