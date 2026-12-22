import { Options } from '@marketplace/core/configuration/util';

const HEIGHTS = ['half', 'tall', 'full'] as const;

export interface GalleryFirstOptions {
  readonly height: (typeof HEIGHTS)[number];
  readonly stickyBar: boolean;
}

export const DEFAULTS: GalleryFirstOptions = {
  height: 'tall',
  stickyBar: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  height,
  stickyBar,
}: Options): GalleryFirstOptions {
  return {
    height: HEIGHTS.find((known) => known === height) ?? DEFAULTS.height,
    stickyBar: typeof stickyBar === 'boolean' ? stickyBar : DEFAULTS.stickyBar,
  };
}
