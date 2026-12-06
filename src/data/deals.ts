/**
 * The 11 deals, one entry each: the content of every deal page (/track-record/[slug]).
 * The words come from content/page-text.md ("Deal pages"); change them there too.
 * Sold deals show audited final figures; deals we still own show figures so far (quarterly report of 30 Sep 2026).
 */
import data from './deals.json';

export interface Deal {
  slug: string; name: string; accent: string; place: string;
  sold: boolean; from: string; to?: string; below?: boolean;
  photo: 'pd1' | 'pd2' | 'pd3' | 'facade';
  lead: string; meta: string;
  figs: [string, string, string][];
  intro: string; bought: [string, string, string][]; total: string;
  changed: [string, string, string][];
  ba: [string, string, string, string][];
  lesson?: string;
  quote: { who: 'priya' | 'marcus' | 'helen' | 'david'; kicker: string; text: string };
}
export const deals = data.deals as Deal[];
export const people = data.people as Record<Deal['quote']['who'], { name: string; role: string; ph: string; alt: string }>;
export const dealHref = (name: string) => {
  const d = deals.find((x) => x.name === name);
  return d ? `/track-record/${d.slug}` : undefined;
};
