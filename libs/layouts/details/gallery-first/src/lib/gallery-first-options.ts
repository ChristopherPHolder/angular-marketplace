import { Options } from '@marketplace/core/configuration/util';

const HEIGHTS = ['half', 'tall', 'full'] as const;

export interface GalleryFirstOptions {
  readonly height: (typeof HEIGHTS)[number];
  readonly actionsInBar: boolean;
}

export const GALLERY_FIRST_DEFAULTS: GalleryFirstOptions = {
  height: 'tall',
  actionsInBar: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readGalleryFirstOptions({
  height,
  actionsInBar,
}: Options): GalleryFirstOptions {
  return {
    height:
      HEIGHTS.find((known) => known === height) ??
      GALLERY_FIRST_DEFAULTS.height,
    actionsInBar:
      typeof actionsInBar === 'boolean'
        ? actionsInBar
        : GALLERY_FIRST_DEFAULTS.actionsInBar,
  };
}
