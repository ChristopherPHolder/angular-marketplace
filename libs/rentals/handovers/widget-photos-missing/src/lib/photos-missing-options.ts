/** What a market can choose about this widget. */
export interface PhotosMissingOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PHOTOS_MISSING_DEFAULTS: PhotosMissingOptions = {
  title: 'Handovers documented',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPhotosMissingOptions(
  options: Partial<PhotosMissingOptions> = {},
): PhotosMissingOptions {
  return { ...PHOTOS_MISSING_DEFAULTS, ...options };
}
