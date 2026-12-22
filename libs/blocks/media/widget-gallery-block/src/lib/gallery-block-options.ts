/** A picture of the market’s own, and what one sees on it. */
export interface GalleryBlockPicture {
  readonly address: string;
  readonly shows: string;
}

/** What a market can choose about this widget. */
export interface GalleryBlockOptions {
  readonly title: string;
  readonly pictures: readonly GalleryBlockPicture[];
}

export const GALLERY_BLOCK_DEFAULTS: GalleryBlockOptions = {
  title: 'Have a look inside',
  pictures: [],
};

/** Fills the gaps. */
export function readGalleryBlockOptions(
  options: Partial<GalleryBlockOptions> = {},
): GalleryBlockOptions {
  return { ...GALLERY_BLOCK_DEFAULTS, ...options };
}
