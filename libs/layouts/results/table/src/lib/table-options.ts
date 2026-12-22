import { Options } from '@marketplace/core/configuration/util';

const FILTERS_CHOICES = ['row', 'drawer'] as const;
const DENSITYS = ['comfortable', 'compact'] as const;

export interface TableOptions {
  readonly filters: (typeof FILTERS_CHOICES)[number];
  readonly density: (typeof DENSITYS)[number];
}

export const TABLE_DEFAULTS: TableOptions = {
  filters: 'row',
  density: 'compact',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readTableOptions({ filters, density }: Options): TableOptions {
  return {
    filters:
      FILTERS_CHOICES.find((known) => known === filters) ??
      TABLE_DEFAULTS.filters,
    density:
      DENSITYS.find((known) => known === density) ?? TABLE_DEFAULTS.density,
  };
}
