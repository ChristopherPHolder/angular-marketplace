import { Options } from '@marketplace/core/configuration/util';

const WIDTH_CHOICES = ['narrow', 'wide'] as const;

export interface EndlessFeedOptions {
  readonly width: (typeof WIDTH_CHOICES)[number];
  readonly backToTop: boolean;
}

export const DEFAULTS: EndlessFeedOptions = {
  width: 'narrow',
  backToTop: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ width, backToTop }: Options): EndlessFeedOptions {
  return {
    width: WIDTH_CHOICES.find((known) => known === width) ?? DEFAULTS.width,
    backToTop: typeof backToTop === 'boolean' ? backToTop : DEFAULTS.backToTop,
  };
}
