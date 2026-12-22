import { Options } from '@marketplace/core/configuration/util';

const MEDIA_SIDES = ['start', 'end'] as const;

export interface SplitScreenOptions {
  readonly mediaSide: (typeof MEDIA_SIDES)[number];
  readonly mediaShare: number;
}

export const DEFAULTS: SplitScreenOptions = {
  mediaSide: 'start',
  mediaShare: 50,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  mediaSide,
  mediaShare,
}: Options): SplitScreenOptions {
  return {
    mediaSide:
      MEDIA_SIDES.find((known) => known === mediaSide) ?? DEFAULTS.mediaSide,
    mediaShare:
      typeof mediaShare === 'number' && mediaShare >= 35 && mediaShare <= 65
        ? mediaShare
        : DEFAULTS.mediaShare,
  };
}
