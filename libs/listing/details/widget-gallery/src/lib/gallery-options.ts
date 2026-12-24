/** What a market can choose about this widget. */
export interface GalleryOptions {
  readonly ratio: '4 / 3' | '3 / 2' | '1' | '16 / 9' | '3 / 4';
  readonly whenEmpty: 'hide' | 'say';
}

export const GALLERY_DEFAULTS: GalleryOptions = {
  ratio: '4 / 3',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readGalleryOptions(
  options: Partial<GalleryOptions> = {},
): GalleryOptions {
  return { ...GALLERY_DEFAULTS, ...options };
}
