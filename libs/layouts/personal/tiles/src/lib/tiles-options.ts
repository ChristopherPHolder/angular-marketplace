import { Options } from '@marketplace/core/configuration/util';

const SIZES = ['airy', 'snug'] as const;

export interface TilesOptions {
  readonly size: (typeof SIZES)[number];
  /** Good for pages people come to for one thing, such as their orders. */
  readonly mainFirst: boolean;
}

export const TILES_DEFAULTS: TilesOptions = { size: 'airy', mainFirst: false };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readTilesOptions({ size, mainFirst }: Options): TilesOptions {
  return {
    size: SIZES.find((known) => known === size) ?? TILES_DEFAULTS.size,
    mainFirst:
      typeof mainFirst === 'boolean' ? mainFirst : TILES_DEFAULTS.mainFirst,
  };
}
