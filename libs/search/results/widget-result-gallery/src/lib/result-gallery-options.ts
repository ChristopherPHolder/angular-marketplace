/** What a market can choose about this widget. */
export interface ResultGalleryOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const RESULT_GALLERY_DEFAULTS: ResultGalleryOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readResultGalleryOptions(
  options: Partial<ResultGalleryOptions> = {},
): ResultGalleryOptions {
  return { ...RESULT_GALLERY_DEFAULTS, ...options };
}
