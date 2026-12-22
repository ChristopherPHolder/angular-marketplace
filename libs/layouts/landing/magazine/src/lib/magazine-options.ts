import { Options } from '@marketplace/core/configuration/util';

const LEADS = ['start', 'end'] as const;

export interface MagazineOptions {
  readonly extraTitle: string;
  readonly lead: (typeof LEADS)[number];
}

export const DEFAULTS: MagazineOptions = {
  extraTitle: 'More stories',
  lead: 'start',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ extraTitle, lead }: Options): MagazineOptions {
  return {
    extraTitle:
      typeof extraTitle === 'string' && extraTitle.trim()
        ? extraTitle
        : DEFAULTS.extraTitle,
    lead: LEADS.find((known) => known === lead) ?? DEFAULTS.lead,
  };
}
