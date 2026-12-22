import { Options } from '@marketplace/core/configuration/util';

const DENSITYS = ['comfortable', 'compact'] as const;

export interface TableOptions {
  readonly density: (typeof DENSITYS)[number];
  readonly detailOpen: boolean;
}

export const TABLE_DEFAULTS: TableOptions = {
  density: 'compact',
  detailOpen: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readTableOptions({
  density,
  detailOpen,
}: Options): TableOptions {
  return {
    density:
      DENSITYS.find((known) => known === density) ?? TABLE_DEFAULTS.density,
    detailOpen:
      typeof detailOpen === 'boolean' ? detailOpen : TABLE_DEFAULTS.detailOpen,
  };
}
