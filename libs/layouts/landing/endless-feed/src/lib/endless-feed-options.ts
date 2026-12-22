import { Options } from '@marketplace/core/configuration/util';

const WIDTH_CHOICES = ['narrow', 'wide'] as const;

export interface EndlessFeedOptions {
  readonly width: (typeof WIDTH_CHOICES)[number];
  readonly backToTop: boolean;
}

export const ENDLESS_FEED_DEFAULTS: EndlessFeedOptions = {
  width: 'narrow',
  backToTop: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readEndlessFeedOptions({
  width,
  backToTop,
}: Options): EndlessFeedOptions {
  return {
    width:
      WIDTH_CHOICES.find((known) => known === width) ??
      ENDLESS_FEED_DEFAULTS.width,
    backToTop:
      typeof backToTop === 'boolean'
        ? backToTop
        : ENDLESS_FEED_DEFAULTS.backToTop,
  };
}
