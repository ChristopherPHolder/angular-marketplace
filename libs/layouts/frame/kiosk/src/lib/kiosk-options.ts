import { Options } from '@marketplace/core/configuration/util';

const SIZES = ['large', 'huge'] as const;

export interface KioskOptions {
  /** Not everybody knows that a screen in a shop can be swiped. */
  readonly scrollButtons: boolean;
  readonly size: (typeof SIZES)[number];
}

export const KIOSK_DEFAULTS: KioskOptions = {
  scrollButtons: true,
  size: 'large',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readKioskOptions({
  scrollButtons,
  size,
}: Options): KioskOptions {
  return {
    scrollButtons:
      typeof scrollButtons === 'boolean'
        ? scrollButtons
        : KIOSK_DEFAULTS.scrollButtons,
    size: SIZES.find((known) => known === size) ?? KIOSK_DEFAULTS.size,
  };
}
