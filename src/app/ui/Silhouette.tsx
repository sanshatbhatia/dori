/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Dori garment line illustrations (flat sketches) in the brand green.

import React from 'react';
import type { Silhouette as Sil } from '../data/catalog';
import { garmentById } from '../data/catalog';

const S = { fill: 'rgba(23,77,51,0.06)', stroke: '#174D33', strokeWidth: 1.6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const L = { fill: 'none', stroke: '#174D33', strokeWidth: 1, strokeLinecap: 'round' as const, opacity: 0.55 };

// blouse/top pieces reused across garments
const crop = (y = 22) => (
  <path {...S} d={`M38 ${y} Q50 ${y + 9} 62 ${y} L72 ${y + 4} L80 ${y + 15} L72 ${y + 19} L68 ${y + 13} L67 ${y + 28} Q50 ${y + 31} 33 ${y + 28} L32 ${y + 13} L28 ${y + 19} L20 ${y + 15} L28 ${y + 4} Z`} />
);

// the kurta of a suit, to the given hem; `flare` widens the hem
const kurta = (hem: number, flare = 0) => (
  <>
    <path {...S} fill="#eef3f0" d={`M39 8 Q50 17 61 8 L71 13 L82 38 L75 41 L67 24 L66 40 L${67 + flare} ${hem} L${33 - flare} ${hem} L34 40 L33 24 L25 41 L18 38 L29 13 Z`} />
    <path {...L} d="M50 13 L50 30" />
  </>
);

const ART: Record<Sil, React.ReactNode> = {
  blouse: (
    <>
      {crop(38)}
      <path {...L} d="M50 47 L50 66 M42 50 Q44 58 41 66 M58 50 Q56 58 59 66" />
    </>
  ),
  corset: (
    <>
      <path {...S} d="M34 42 Q42 36 50 42 Q58 36 66 42 L64 58 Q66 70 68 80 Q50 84 32 80 Q34 70 36 58 Z" />
      <path {...L} d="M50 42 L50 82 M42 41 Q40 62 40 81 M58 41 Q60 62 60 81" />
    </>
  ),
  kurti: (
    <>
      <path {...S} d="M38 14 Q50 22 62 14 L74 19 L84 44 L76 47 L68 30 L68 100 L32 100 L32 30 L24 47 L16 44 L26 19 Z" />
      <path {...L} d="M50 18 L50 40 M32 86 L36 100 M68 86 L64 100" />
    </>
  ),
  anarkali: (
    <>
      <path {...S} d="M40 12 Q50 20 60 12 L70 16 L82 42 L75 45 L66 28 L64 46 Q82 80 90 112 Q50 118 10 112 Q18 80 36 46 L34 28 L25 45 L18 42 L30 16 Z" />
      <path {...L} d="M36 46 Q50 50 64 46 M44 50 L34 112 M56 50 L66 112 M50 50 L50 114" />
    </>
  ),
  palazzo: (
    <>
      <path {...S} d="M35 62 L65 62 Q74 90 80 115 L53 115 L50 78 L47 115 L20 115 Q26 90 35 62 Z" />
      <path {...L} d="M40 72 L31 114 M45 74 L40 114 M60 72 L69 114 M55 74 L60 114" />
      {kurta(66)}
    </>
  ),
  salwar: (
    <>
      <path {...S} d="M33 74 L67 74 Q80 90 66 110 L67 116 L55 116 L55 110 Q53 96 50 88 Q47 96 45 110 L45 116 L33 116 L34 110 Q20 90 33 74 Z" />
      <path {...L} d="M34 110 L45 110 M55 110 L66 110 M36 88 Q42 98 41 108 M64 88 Q58 98 59 108 M31 90 Q36 100 37 109 M69 90 Q64 100 63 109" />
      {kurta(84, 5)}
    </>
  ),
  pantsuit: (
    <>
      <path {...S} d="M37 88 L35 116 L46 116 L50 92 L54 116 L65 116 L63 88 Z" />
      <path {...L} d="M41 98 L40.5 116 M59 98 L59.5 116" />
      {kurta(98)}
      <path {...L} d="M34 82 L36 98 M66 82 L64 98" />
    </>
  ),
  saree: (
    <>
      <path {...S} d="M40 20 Q50 26 60 20 L62 36 Q62 44 60 50 Q66 80 66 114 L34 114 Q34 80 40 50 Q38 44 38 36 Z" />
      <path {...S} d="M60 20 Q70 40 46 56 Q30 66 36 80 L42 78 Q40 68 52 60 Q74 44 66 20 Z" />
      <path {...L} d="M44 82 L42 114 M50 82 L50 114 M56 82 L58 114" />
    </>
  ),
  lehenga: (
    <>
      {crop(14)}
      <path {...S} d="M34 48 Q50 52 66 48 Q80 80 92 114 Q50 120 8 114 Q20 80 34 48 Z" />
      <path {...L} d="M42 52 L30 116 M50 53 L50 118 M58 52 L70 116" />
      <path {...L} d="M62 16 Q80 40 70 70" opacity={0.8} />
    </>
  ),
  sharara: (
    <>
      <path {...S} d="M38 10 Q50 18 62 10 L72 15 L82 38 L75 41 L67 25 L67 62 L33 62 L33 25 L25 41 L18 38 L28 15 Z" />
      <path {...S} d="M34 62 L66 62 L68 82 Q84 100 86 114 L56 114 L50 86 L44 114 L14 114 Q16 100 32 82 Z" />
    </>
  ),
  kaftan: (
    <>
      <path {...S} d="M40 14 Q50 22 60 14 L92 30 L86 50 L66 42 L70 110 L30 110 L34 42 L14 50 L8 30 Z" />
      <path {...L} d="M50 18 L50 44 M34 42 L66 42" />
    </>
  ),
  dress: (
    <>
      <path {...S} d="M40 14 Q50 22 60 14 L70 18 L76 30 L68 33 L64 26 L63 46 Q76 72 82 98 Q50 104 18 98 Q24 72 37 46 L36 26 L32 33 L24 30 L30 18 Z" />
      <path {...L} d="M37 46 Q50 50 63 46 M46 50 L40 100 M54 50 L60 100" />
    </>
  ),
  shirt: (
    <>
      <path {...S} d="M40 14 L50 24 L60 14 L72 19 L86 64 L78 66 L68 34 L68 92 L32 92 L32 34 L22 66 L14 64 L28 19 Z" />
      <path {...S} d="M40 14 L46 30 L50 24 L54 30 L60 14" />
      <path {...L} d="M50 26 L50 92" />
      {[40, 52, 64, 76].map((y) => (
        <circle key={y} cx="52.5" cy={y} r="1" fill="#174D33" />
      ))}
    </>
  ),
  top: (
    <>
      <path {...S} d="M38 22 Q50 30 62 22 L74 26 L80 40 L72 43 L68 36 L68 62 Q76 70 78 80 Q50 84 22 80 Q24 70 32 62 L32 36 L28 43 L20 40 L26 26 Z" />
      <path {...L} d="M32 62 Q50 66 68 62" />
    </>
  ),
  trousers: (
    <>
      <path {...S} d="M32 16 L68 16 L72 112 L56 112 L50 42 L44 112 L28 112 Z" />
      <path {...L} d="M32 24 L68 24 M50 24 L50 42" />
    </>
  ),
  skirt: (
    <>
      <path {...S} d="M36 30 L64 30 L66 38 Q80 74 86 100 Q50 106 14 100 Q20 74 34 38 Z" />
      <path {...L} d="M34 38 L66 38 M44 40 L36 102 M56 40 L64 102" />
    </>
  ),
  coord: (
    <>
      <path {...S} d="M40 8 L50 16 L60 8 L70 12 L80 40 L73 42 L66 24 L66 52 L34 52 L34 24 L27 42 L20 40 L30 12 Z" />
      <path {...S} d="M34 56 L66 56 L69 114 L55 114 L50 70 L45 114 L31 114 Z" />
      <path {...L} d="M50 18 L50 52" />
    </>
  ),
  jacket: (
    <>
      <path {...S} d="M38 14 L50 20 L62 14 L74 19 L86 66 L78 68 L68 36 L68 94 L32 94 L32 36 L22 68 L14 66 L26 19 Z" />
      <path {...S} d="M38 14 L44 40 L50 58 L56 40 L62 14 L56 24 L50 20 L44 24 Z" />
      <path {...L} d="M50 58 L50 94 M36 70 L44 70" />
    </>
  ),
  gown: (
    <>
      <path {...S} d="M38 18 Q50 24 62 18 L64 32 Q62 42 60 46 Q72 80 84 114 Q50 120 16 114 Q28 80 40 46 Q38 42 36 32 Z" />
      <path {...S} d="M62 18 Q74 40 50 60 Q38 70 40 84 L46 82 Q46 72 56 64 Q78 46 68 18 Z" />
      <path {...L} d="M46 86 L36 116 M54 86 L64 116" />
    </>
  ),
  dhoti: (
    <>
      {crop(10)}
      <path {...S} d="M32 46 L68 46 Q72 70 70 90 L72 112 L58 112 L56 92 Q52 76 50 66 Q48 76 44 92 L42 112 L28 112 L30 90 Q28 70 32 46 Z" />
      <path {...L} d="M40 50 Q50 64 60 50 M44 54 Q50 70 56 54" />
    </>
  ),
};

export const GarmentArt: React.FC<{ silhouette: Sil; className?: string }> = ({ silhouette, className }) => (
  <svg viewBox="0 0 100 124" className={className} aria-hidden="true">
    {ART[silhouette]}
  </svg>
);

export const GarmentArtFor: React.FC<{ garmentId?: string; className?: string }> = ({ garmentId, className }) => {
  const g = garmentById(garmentId);
  return <GarmentArt silhouette={g?.silhouette || 'kurti'} className={className} />;
};

type Pt = [number, number];

/** smooth open curve through the points (Catmull-Rom) */
const smooth = (p: Pt[], move = true) => {
  let d = move ? `M ${p[0][0]} ${p[0][1]}` : '';
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]];
    const f = (n: number) => n.toFixed(1);
    d += ` C ${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`;
  }
  return d;
};

/**
 * Body-type illustrations: a front-facing figure from head to knee. Only the shoulder, bust, waist
 * and hip widths change between types, so the cards can be compared at a glance.
 */
const BODY_WIDTHS = {
  // half-widths at the shoulder, bust, waist, hip and upper thigh
  apple: [18.5, 19, 21, 18.5, 16],
  pear: [15.5, 14, 11.5, 23.5, 22],
  hourglass: [19.5, 18, 10.5, 20.5, 18.5],
  rectangle: [17.5, 15.5, 14.5, 16.5, 15],
  unsure: [17.5, 16, 13.5, 18, 16.5],
};
export const BodyShape: React.FC<{ type: keyof typeof BODY_WIDTHS; className?: string }> = ({ type, className }) => {
  const [sh, bu, wa, hi, th] = BODY_WIDTHS[type];
  const c = 50;
  const side = (k: 1 | -1) => {
    const X = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [c + k * x, y]);
    return {
      // neck, shoulder, bust, waist, hip and the outside of the leg down to the knee
      body: X([[3.4, 22], [3.8, 28], [8, 31.5], [sh - 3, 34], [sh - 0.5, 38], [sh - 2.4, 45], [bu, 53], [(bu + wa) / 2, 62], [wa, 71], [(wa + hi) / 2 + 0.8, 80], [hi, 91], [th, 106], [th * 0.72 + 1.5, 124], [th * 0.5 + 2.5, 142]]),
      leg: X([[2.6, 142], [2, 124], [0.8, 108], [0, 101]]),
      arm: X([[sh - 3, 34], [sh + 0.8, 37], [sh + 3, 46], [Math.max(sh, wa) + 6.5, 66], [hi + 7, 86], [hi + 8, 95], [hi + 5.6, 97], [hi + 4, 87], [Math.max(sh, wa) + 2.6, 68], [sh - 1.4, 50], [sh - 2.6, 44]]),
    };
  };
  const [L, R] = [side(-1), side(1)];
  const line = { stroke: '#174D33', strokeWidth: 1.3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const, strokeDasharray: type === 'unsure' ? '3 2.6' : undefined };
  const last = (p: Pt[]) => p[p.length - 1];
  const outline = `${smooth(L.body)} L ${L.leg[0].join(' ')}${smooth(L.leg, false)} ${smooth([...R.leg].reverse(), false)} L ${last(R.body).join(' ')}${smooth([...R.body].reverse(), false)}`;
  return (
    <svg viewBox="8 2 84 142" className={className} aria-hidden="true">
      {[L, R].map((s, i) => (
        <path key={i} d={smooth(s.arm)} fill="#f1f5f2" {...line} strokeWidth={1.1} />
      ))}
      <path d={outline} fill="#dfe8e2" {...line} />
      <ellipse cx={c} cy="14" rx="7" ry="9" fill="#dfe8e2" {...line} />
      {type === 'unsure' ? (
        <text x={c} y="80" textAnchor="middle" fontSize="26" fill="#174D33" fontFamily="serif">
          ?
        </text>
      ) : (
        ([[bu, 53], [wa, 71], [hi, 91]] as Pt[]).map(([w, y]) => (
          <path key={y} d={`M ${c - w} ${y} Q ${c} ${y + 4} ${c + w} ${y}`} fill="none" stroke="#174D33" strokeWidth="0.9" strokeDasharray="2.4 2" opacity="0.6" />
        ))
      )}
    </svg>
  );
};
