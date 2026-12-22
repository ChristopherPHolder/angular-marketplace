import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;

export interface FiltersBesideOptions {
  readonly side: (typeof SIDES)[number];
  readonly filtersOpen: boolean;
}

export const FILTERS_BESIDE_DEFAULTS: FiltersBesideOptions = {
  side: 'start',
  filtersOpen: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readFiltersBesideOptions({
  side,
  filtersOpen,
}: Options): FiltersBesideOptions {
  return {
    side: SIDES.find((known) => known === side) ?? FILTERS_BESIDE_DEFAULTS.side,
    filtersOpen:
      typeof filtersOpen === 'boolean'
        ? filtersOpen
        : FILTERS_BESIDE_DEFAULTS.filtersOpen,
  };
}
