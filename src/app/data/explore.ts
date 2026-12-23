/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Explore sample set. Every image here is Dori's own: looks rendered from the Design Studio, or
// Dori's line illustrations. No third-party or scraped imagery is used.

import { getDefaults } from '../../data/garments';
import type { BodyType, ClothingStyle, ExploreItem, FitProfile, StudioConfig } from '../services/types';

const look = (sel: Record<string, string>, beltLatkan: StudioConfig['beltLatkan'] = 'heavy'): StudioConfig => ({
  studioGarment: 'lehenga',
  selection: { ...getDefaults('lehenga'), ...sel },
  beltLatkan,
});

const SOURCE_STUDIO = 'Rendered in the Dori Design Studio';
const SOURCE_ILLUSTRATION = 'Dori illustration';

export const EXPLORE_ITEMS: ExploreItem[] = [
  {
    id: 'exp_peplum_tiered',
    title: 'Peplum & tiered lehenga',
    garmentId: 'lehenga_set',
    family: 'indian',
    occasion: 'occasional',
    tags: ['Wedding guest', 'Festive', 'Lehengas'],
    image: { kind: 'render', src: '/assets/explore/peplum-tiered.jpg' },
    studio: look({ blouseFront: 'peplum', neckline: 'sweetheart', sleeves: 'flared', skirt: 'tiered', dupattaDrape: 'oneShoulder' }),
    source: SOURCE_STUDIO,
    description: 'A flared peplum blouse over a three-tier skirt, with the dupatta over one shoulder.',
  },
  {
    id: 'exp_corset_mermaid',
    title: 'Corset with mermaid skirt',
    garmentId: 'lehenga_set',
    family: 'indo_western',
    occasion: 'occasional',
    tags: ['Reception', 'Fusion', 'Lehengas'],
    image: { kind: 'render', src: '/assets/explore/corset-mermaid.jpg' },
    studio: look({ blouseFront: 'corset', neckline: 'square', sleeves: 'sleeveless', skirt: 'mermaid', dupattaDrape: 'bothShoulders' }, 'light'),
    source: SOURCE_STUDIO,
    description: 'A structured corset and a fitted mermaid skirt, finished with a cape-style dupatta.',
  },
  {
    id: 'exp_halfsaree',
    title: 'Half-saree drape',
    garmentId: 'lehenga_set',
    family: 'indian',
    occasion: 'occasional',
    tags: ['Festive', 'Traditional', 'Lehengas'],
    image: { kind: 'render', src: '/assets/explore/half-saree.jpg' },
    studio: look({ blouseFront: 'fitted', neckline: 'boat', sleeves: 'elbow', skirt: 'pleated', dupattaDrape: 'aroundBody' }),
    source: SOURCE_STUDIO,
    description: 'A pleated pallu across the bodice, belted at the waist and wrapped over the skirt.',
  },
  {
    id: 'exp_jacket_set',
    title: 'Jacket lehenga set',
    garmentId: 'lehenga_set',
    family: 'indo_western',
    occasion: 'formal',
    tags: ['Cocktail', 'Fusion', 'Lehengas'],
    image: { kind: 'render', src: '/assets/explore/jacket-set.jpg' },
    studio: look({ blouseFront: 'jacket', neckline: 'vneck', sleeves: 'threequarter', skirt: 'aline' }, 'none'),
    source: SOURCE_STUDIO,
    description: 'An open jacket over the choli, worn without a dupatta for an evening look.',
  },
  {
    id: 'exp_halter_cross',
    title: 'Halter & cross-body dupatta',
    garmentId: 'lehenga_set',
    family: 'indian',
    occasion: 'occasional',
    tags: ['Sangeet', 'Festive', 'Lehengas'],
    image: { kind: 'render', src: '/assets/explore/halter-cross.jpg' },
    studio: look({ blouseFront: 'fitted', neckline: 'halter', sleeves: 'sleeveless', blouseBack: 'tieBack', skirt: 'flared', dupattaDrape: 'crossBody' }),
    source: SOURCE_STUDIO,
    description: 'A gathered halter with a tie back and a pleated cross-body dupatta.',
  },
  {
    id: 'exp_classic_round',
    title: 'Classic round-neck lehenga',
    garmentId: 'lehenga_set',
    family: 'indian',
    occasion: 'casual',
    tags: ['Daytime', 'Lehengas'],
    image: { kind: 'render', src: '/assets/explore/classic-round.jpg' },
    studio: look({ blouseFront: 'fitted', neckline: 'round', sleeves: 'short', skirt: 'circular', dupattaDrape: 'oneShoulder' }, 'light'),
    source: SOURCE_STUDIO,
    description: 'An easy round neck, short sleeves and a circular skirt for daytime functions.',
  },
  {
    id: 'exp_anarkali',
    title: 'Floor-length Anarkali',
    garmentId: 'anarkali_suit',
    family: 'indian',
    occasion: 'occasional',
    tags: ['Wedding guest', 'Festive'],
    image: { kind: 'silhouette', garmentId: 'anarkali_suit' },
    source: SOURCE_ILLUSTRATION,
    description: 'A fitted bodice that flares into a full, floor-length skirt.',
  },
  {
    id: 'exp_kurti',
    title: 'Everyday straight kurti',
    garmentId: 'simple_kurti',
    family: 'indian',
    occasion: 'casual',
    tags: ['Everyday kurtis', 'Office'],
    image: { kind: 'silhouette', garmentId: 'simple_kurti' },
    source: SOURCE_ILLUSTRATION,
    description: 'A clean straight kurti with side slits, easy for work and weekends.',
  },
  {
    id: 'exp_blouse',
    title: 'Sweetheart saree blouse',
    garmentId: 'blouse_lined',
    family: 'indian',
    occasion: 'occasional',
    tags: ['Blouses', 'Festive'],
    image: { kind: 'silhouette', garmentId: 'blouse_lined' },
    source: SOURCE_ILLUSTRATION,
    description: 'A lined blouse with a sweetheart neck to pair with your saree.',
  },
  {
    id: 'exp_saree_gown',
    title: 'Pre-draped saree gown',
    garmentId: 'saree_gown',
    family: 'indo_western',
    occasion: 'occasional',
    tags: ['Reception', 'Fusion'],
    image: { kind: 'silhouette', garmentId: 'saree_gown' },
    source: SOURCE_ILLUSTRATION,
    description: 'The ease of a gown with a saree’s pleats and pallu.',
  },
  {
    id: 'exp_coord',
    title: 'Tailored co-ord set',
    garmentId: 'coord',
    family: 'western',
    occasion: 'formal',
    tags: ['Office', 'Contemporary'],
    image: { kind: 'silhouette', garmentId: 'coord' },
    source: SOURCE_ILLUSTRATION,
    description: 'A matching shirt and trousers cut to your measurements.',
  },
  {
    id: 'exp_dress',
    title: 'Midi wrap dress',
    garmentId: 'dress',
    family: 'western',
    occasion: 'casual',
    tags: ['Everyday', 'Contemporary'],
    image: { kind: 'silhouette', garmentId: 'dress' },
    source: SOURCE_ILLUSTRATION,
    description: 'A softly fitted midi dress for days out and dinners.',
  },
  {
    id: 'exp_dhoti',
    title: 'Dhoti pants & crop top',
    garmentId: 'dhoti_croptop',
    family: 'indo_western',
    occasion: 'occasional',
    tags: ['Mehendi', 'Fusion'],
    image: { kind: 'silhouette', garmentId: 'dhoti_croptop' },
    source: SOURCE_ILLUSTRATION,
    description: 'Draped dhoti pants with a fitted crop top: festive and easy to move in.',
  },
  {
    id: 'exp_sharara',
    title: 'Sharara set',
    garmentId: 'sharara',
    family: 'indian',
    occasion: 'occasional',
    tags: ['Wedding guest', 'Festive'],
    image: { kind: 'silhouette', garmentId: 'sharara' },
    source: SOURCE_ILLUSTRATION,
    description: 'A short kurta over wide, flared sharara pants.',
  },
  {
    id: 'exp_kaftan',
    title: 'Relaxed kaftan',
    garmentId: 'kaftan',
    family: 'indian',
    occasion: 'casual',
    tags: ['Everyday', 'Resort'],
    image: { kind: 'silhouette', garmentId: 'kaftan' },
    source: SOURCE_ILLUSTRATION,
    description: 'A flowing kaftan for comfort at home or on holiday.',
  },
];

// ---- suggestions --------------------------------------------------------------------------------

/** which looks go with each style a customer says they wear */
const STYLE_MATCH: Record<ClothingStyle, string[]> = {
  casual: ['exp_classic_round', 'exp_kurti', 'exp_dress'],
  formal: ['exp_coord', 'exp_jacket_set', 'exp_kurti'],
  traditional: ['exp_halfsaree', 'exp_classic_round', 'exp_anarkali', 'exp_blouse'],
  indo_western: ['exp_corset_mermaid', 'exp_jacket_set', 'exp_dhoti', 'exp_saree_gown'],
  western: ['exp_dress', 'exp_coord', 'exp_corset_mermaid'],
  party: ['exp_corset_mermaid', 'exp_saree_gown', 'exp_peplum_tiered', 'exp_halter_cross'],
  sportswear: ['exp_coord', 'exp_dhoti'],
  ethnic_chic: ['exp_jacket_set', 'exp_halter_cross', 'exp_dhoti', 'exp_sharara'],
  minimalist: ['exp_kurti', 'exp_coord', 'exp_classic_round'],
  street: ['exp_coord', 'exp_dhoti'],
  resort: ['exp_kaftan', 'exp_dress', 'exp_halter_cross'],
  retro: ['exp_peplum_tiered', 'exp_blouse', 'exp_dress'],
};

/** looks that follow the styling idea shown for each body type */
const BODY_MATCH: Record<BodyType, string[]> = {
  apple: ['exp_jacket_set', 'exp_anarkali', 'exp_kaftan'],
  pear: ['exp_halfsaree', 'exp_halter_cross', 'exp_blouse', 'exp_anarkali'],
  hourglass: ['exp_corset_mermaid', 'exp_peplum_tiered', 'exp_dress', 'exp_saree_gown'],
  rectangle: ['exp_peplum_tiered', 'exp_halfsaree', 'exp_sharara'],
  unsure: [],
};

/** looks picked for this customer, best first, with the reason shown on the card */
export const suggestionsFor = (items: ExploreItem[], profile: FitProfile, limit = 4) =>
  items
    .map((item) => {
      const styles = (profile.styles || []).filter((s) => STYLE_MATCH[s].includes(item.id));
      const body = !!profile.bodyType && BODY_MATCH[profile.bodyType].includes(item.id);
      return { item, style: styles[0], body, score: styles.length * 2 + (body ? 1.5 : 0) };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
