import { Options } from '@marketplace/core/configuration/util';

const SIZES = ['airy', 'snug'] as const;

export interface TilesOptions {
  readonly size: (typeof SIZES)[number];
  /** Good for pages people come to for one thing, such as their orders. */
  readonly mainFirst: boolean;
}

export const DEFAULTS: TilesOptions = { size: 'airy', mainFirst: false };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ size, mainFirst }: Options): TilesOptions {
  return {
    size: SIZES.find((known) => known === size) ?? DEFAULTS.size,
    mainFirst: typeof mainFirst === 'boolean' ? mainFirst : DEFAULTS.mainFirst,
  };
}
