/**
 * Share images (Open Graph): the card for every page, used by Layout.astro and scripts/build-og.mjs.
 * Words: content/page-text.md "Share images". Static pages are in share.json; the 11 deal pages come from deals.json.
 */
import share from './share.json' with { type: 'json' };
import deals from './deals.json' with { type: 'json' };

export interface ShareCard {
  key: string; path: string; label: string; flag?: string; h1: string; sub?: string;
  stat?: [string, string, string]; photo: string; position?: string;
}

export const site = share.site;
export const tagline = share.tagline;
export const domain = share.domain;
export const cta = share.cta;

export const cards: ShareCard[] = [
  ...(share.pages as ShareCard[]),
  ...deals.deals.map((d: any) => ({
    key: `track-record-${d.slug}`,
    path: `/track-record/${d.slug}`,
    label: d.sold ? `${d.place.split(',')[0]} · Sold in ${d.to}` : `${d.place.split(',')[0]} · Ongoing since ${d.from}`,
    flag: d.below ? 'Below target' : undefined,
    h1: `${d.name}, *${d.accent}*`,
    stat: d.figs[0],
    photo: `deals/${d.photo}.jpg`,
  })),
];

/** The share image for a page path; pages without their own card use the Home card. */
export const cardFor = (path: string): ShareCard => {
  const clean = path.replace(/\/+$/, '') || '/';
  return cards.find((c) => c.path === clean) ?? cards[0];
};
