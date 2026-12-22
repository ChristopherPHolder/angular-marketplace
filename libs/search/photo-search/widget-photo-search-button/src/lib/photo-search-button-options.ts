/** What a market can choose about this widget. */
export interface PhotoSearchButtonOptions {
  readonly title: string;
  readonly text: string;
}

export const PHOTO_SEARCH_BUTTON_DEFAULTS: PhotoSearchButtonOptions = {
  title: 'Search with a photo',
  text: 'Take a picture of what you like, and we look for something like it.',
};

/** Fills the gaps. */
export function readPhotoSearchButtonOptions(
  options: Partial<PhotoSearchButtonOptions> = {},
): PhotoSearchButtonOptions {
  return { ...PHOTO_SEARCH_BUTTON_DEFAULTS, ...options };
}
