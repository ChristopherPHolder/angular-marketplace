import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;

export interface FiltersBesideOptions {
  readonly side: (typeof SIDES)[number];
  readonly filtersOpen: boolean;
}

export const DEFAULTS: FiltersBesideOptions = {
  side: 'start',
  filtersOpen: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  side,
  filtersOpen,
}: Options): FiltersBesideOptions {
  return {
    side: SIDES.find((known) => known === side) ?? DEFAULTS.side,
    filtersOpen:
      typeof filtersOpen === 'boolean' ? filtersOpen : DEFAULTS.filtersOpen,
  };
}
