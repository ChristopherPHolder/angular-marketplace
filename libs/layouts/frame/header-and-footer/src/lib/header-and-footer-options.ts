import { Options } from '@marketplace/core/configuration/util';

const WIDTH_CHOICES = ['narrow', 'wide', 'full'] as const;
const NAVIGATIONS = ['beside', 'below'] as const;

export interface HeaderAndFooterOptions {
  readonly width: (typeof WIDTH_CHOICES)[number];
  readonly navigation: (typeof NAVIGATIONS)[number];
  readonly stickyHeader: boolean;
}

export const DEFAULTS: HeaderAndFooterOptions = {
  width: 'wide',
  navigation: 'beside',
  stickyHeader: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  width,
  navigation,
  stickyHeader,
}: Options): HeaderAndFooterOptions {
  return {
    width: WIDTH_CHOICES.find((known) => known === width) ?? DEFAULTS.width,
    navigation:
      NAVIGATIONS.find((known) => known === navigation) ?? DEFAULTS.navigation,
    stickyHeader:
      typeof stickyHeader === 'boolean' ? stickyHeader : DEFAULTS.stickyHeader,
  };
}
