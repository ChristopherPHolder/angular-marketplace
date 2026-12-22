import { Options } from '@marketplace/core/configuration/util';

const MEDIAS = ['wide', 'even', 'narrow'] as const;
const ACTIONS_CHOICES = ['bar', 'inline'] as const;

export interface TwoColumnsOptions {
  readonly media: (typeof MEDIAS)[number];
  readonly actions: (typeof ACTIONS_CHOICES)[number];
}

export const DEFAULTS: TwoColumnsOptions = { media: 'even', actions: 'bar' };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ media, actions }: Options): TwoColumnsOptions {
  return {
    media: MEDIAS.find((known) => known === media) ?? DEFAULTS.media,
    actions:
      ACTIONS_CHOICES.find((known) => known === actions) ?? DEFAULTS.actions,
  };
}
