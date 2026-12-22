import { Options } from '@marketplace/core/configuration/util';

const HERO_HEIGHTS = ['medium', 'tall', 'full'] as const;
const EXTRAS = ['beside', 'below'] as const;

export interface ShopWindowOptions {
  readonly heroHeight: (typeof HERO_HEIGHTS)[number];
  readonly extra: (typeof EXTRAS)[number];
}

export const DEFAULTS: ShopWindowOptions = {
  heroHeight: 'tall',
  extra: 'below',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ heroHeight, extra }: Options): ShopWindowOptions {
  return {
    heroHeight:
      HERO_HEIGHTS.find((known) => known === heroHeight) ?? DEFAULTS.heroHeight,
    extra: EXTRAS.find((known) => known === extra) ?? DEFAULTS.extra,
  };
}
