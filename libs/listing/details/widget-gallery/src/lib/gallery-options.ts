/** What a market can choose about this widget. */
export interface GalleryOptions {
  readonly ratio: '4 / 3' | '1' | '16 / 9' | '3 / 4';
}

export const GALLERY_DEFAULTS: GalleryOptions = {
  ratio: '4 / 3',
};

/** Fills the gaps. */
export function readGalleryOptions(
  options: Partial<GalleryOptions> = {},
): GalleryOptions {
  return { ...GALLERY_DEFAULTS, ...options };
}
