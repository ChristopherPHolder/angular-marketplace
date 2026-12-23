/** What a market can choose about this widget. */
export interface PhotoTipsOptions {
  readonly title: string;
  /** How many tips at once. The next ones come with the next photo. */
  readonly most: number;
}

export const PHOTO_TIPS_DEFAULTS: PhotoTipsOptions = {
  title: 'The next photo',
  most: 2,
};

/** Fills the gaps. */
export function readPhotoTipsOptions(
  options: Partial<PhotoTipsOptions> = {},
): PhotoTipsOptions {
  return { ...PHOTO_TIPS_DEFAULTS, ...options };
}
