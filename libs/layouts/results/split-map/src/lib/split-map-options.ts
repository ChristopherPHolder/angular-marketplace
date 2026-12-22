import { Options } from '@marketplace/core/configuration/util';

const MAP_SIDES = ['start', 'end'] as const;
const SHEETS = ['peek', 'half', 'full'] as const;

export interface SplitMapOptions {
  readonly mapSide: (typeof MAP_SIDES)[number];
  readonly mapShare: number;
  readonly sheet: (typeof SHEETS)[number];
}

export const SPLIT_MAP_DEFAULTS: SplitMapOptions = {
  mapSide: 'end',
  mapShare: 50,
  sheet: 'half',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readSplitMapOptions({
  mapSide,
  mapShare,
  sheet,
}: Options): SplitMapOptions {
  return {
    mapSide:
      MAP_SIDES.find((known) => known === mapSide) ??
      SPLIT_MAP_DEFAULTS.mapSide,
    mapShare:
      typeof mapShare === 'number' && mapShare >= 30 && mapShare <= 70
        ? mapShare
        : SPLIT_MAP_DEFAULTS.mapShare,
    sheet: SHEETS.find((known) => known === sheet) ?? SPLIT_MAP_DEFAULTS.sheet,
  };
}
