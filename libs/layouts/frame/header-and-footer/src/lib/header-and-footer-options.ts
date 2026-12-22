import { Options } from '@marketplace/core/configuration/util';

const WIDTH_CHOICES = ['narrow', 'wide', 'full'] as const;
const NAVIGATIONS = ['beside', 'below'] as const;

export interface HeaderAndFooterOptions {
  readonly width: (typeof WIDTH_CHOICES)[number];
  readonly navigation: (typeof NAVIGATIONS)[number];
  readonly stickyHeader: boolean;
}

export const HEADER_AND_FOOTER_DEFAULTS: HeaderAndFooterOptions = {
  width: 'wide',
  navigation: 'beside',
  stickyHeader: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readHeaderAndFooterOptions({
  width,
  navigation,
  stickyHeader,
}: Options): HeaderAndFooterOptions {
  return {
    width:
      WIDTH_CHOICES.find((known) => known === width) ??
      HEADER_AND_FOOTER_DEFAULTS.width,
    navigation:
      NAVIGATIONS.find((known) => known === navigation) ??
      HEADER_AND_FOOTER_DEFAULTS.navigation,
    stickyHeader:
      typeof stickyHeader === 'boolean'
        ? stickyHeader
        : HEADER_AND_FOOTER_DEFAULTS.stickyHeader,
  };
}
