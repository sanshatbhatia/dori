import type {Plugin} from 'vite';

// The site shows its own model: new head, warmer skin. The Studio code is untouched; only the
// pictures it loads and its skin colours are swapped while the site is built.
const PICTURES = /\/assets\/(?:painted\/)?(dori-face|head-back|skin-texture-back|skin-texture|arms-stretch-back|arms-stretch|dupatta-one-shoulder-back|dupatta-one-shoulder)\.png/g;
const SKIN = /#(eec6ad|eed0ab|efc9b0|efcab2|f3d2bd|f3d8bc|f4d6c2|f6dccb|f9e0cf|fae1ce|fde9dc|fdebdf|fdeee2)\b/gi;
// (the last swap lightens the lapel shadow, which smudged on bare skin)
const K = [0.895, 0.768, 0.644];
const warm = (_: string, hex: string) => '#' + K.map((k, i) => Math.round(parseInt(hex.slice(i * 2, i * 2 + 2), 16) * k).toString(16).padStart(2, '0')).join('');

export const model = (): Plugin => ({
  name: 'site-model',
  enforce: 'pre',
  transform: (code, id) => (/src\/(data|components)\//.test(id) ? code.replace(PICTURES, (_, n) => `/assets/model/${n === 'dori-face' ? 'face' : n}.png`).replace(SKIN, warm).replace('rgba(40,52,40,0.28)', 'rgba(110,70,40,0.1)') : null),
});
