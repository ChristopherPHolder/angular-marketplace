/** What a market can choose about this widget. */
export interface ReviewPhotosOptions {
  readonly title: string;
}

export const REVIEW_PHOTOS_DEFAULTS: ReviewPhotosOptions = {
  title: 'Photos from buyers',
};

/** Fills the gaps. */
export function readReviewPhotosOptions(
  options: Partial<ReviewPhotosOptions> = {},
): ReviewPhotosOptions {
  return { ...REVIEW_PHOTOS_DEFAULTS, ...options };
}
