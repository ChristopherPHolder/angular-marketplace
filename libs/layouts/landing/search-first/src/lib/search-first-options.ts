import { Options } from '@marketplace/core/configuration/util';

const SEARCH_ATS = ['top', 'bottom'] as const;

export interface SearchFirstOptions {
  /** The bottom is where a thumb can reach it. */
  readonly searchAt: (typeof SEARCH_ATS)[number];
  readonly shortcut: boolean;
}

export const SEARCH_FIRST_DEFAULTS: SearchFirstOptions = {
  searchAt: 'bottom',
  shortcut: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readSearchFirstOptions({
  searchAt,
  shortcut,
}: Options): SearchFirstOptions {
  return {
    searchAt:
      SEARCH_ATS.find((known) => known === searchAt) ??
      SEARCH_FIRST_DEFAULTS.searchAt,
    shortcut:
      typeof shortcut === 'boolean' ? shortcut : SEARCH_FIRST_DEFAULTS.shortcut,
  };
}
