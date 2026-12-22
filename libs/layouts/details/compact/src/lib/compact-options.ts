import { Options } from '@marketplace/core/configuration/util';

const THUMBNAILS = ['small', 'medium'] as const;

export interface CompactOptions {
  readonly unfolded: boolean;
  readonly thumbnail: (typeof THUMBNAILS)[number];
}

export const COMPACT_DEFAULTS: CompactOptions = {
  unfolded: false,
  thumbnail: 'small',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readCompactOptions({
  unfolded,
  thumbnail,
}: Options): CompactOptions {
  return {
    unfolded:
      typeof unfolded === 'boolean' ? unfolded : COMPACT_DEFAULTS.unfolded,
    thumbnail:
      THUMBNAILS.find((known) => known === thumbnail) ??
      COMPACT_DEFAULTS.thumbnail,
  };
}
