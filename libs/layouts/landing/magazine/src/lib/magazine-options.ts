import { Options } from '@marketplace/core/configuration/util';

const LEADS = ['start', 'end'] as const;

export interface MagazineOptions {
  readonly extraTitle: string;
  readonly lead: (typeof LEADS)[number];
}

export const MAGAZINE_DEFAULTS: MagazineOptions = {
  extraTitle: 'More stories',
  lead: 'start',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readMagazineOptions({
  extraTitle,
  lead,
}: Options): MagazineOptions {
  return {
    extraTitle:
      typeof extraTitle === 'string' && extraTitle.trim()
        ? extraTitle
        : MAGAZINE_DEFAULTS.extraTitle,
    lead: LEADS.find((known) => known === lead) ?? MAGAZINE_DEFAULTS.lead,
  };
}
