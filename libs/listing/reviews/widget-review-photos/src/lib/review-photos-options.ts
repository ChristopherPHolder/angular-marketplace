/** What a market can choose about this widget. */
export interface ReviewPhotosOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REVIEW_PHOTOS_DEFAULTS: ReviewPhotosOptions = {
  title: 'Photos from buyers',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readReviewPhotosOptions(
  options: Partial<ReviewPhotosOptions> = {},
): ReviewPhotosOptions {
  return { ...REVIEW_PHOTOS_DEFAULTS, ...options };
}
