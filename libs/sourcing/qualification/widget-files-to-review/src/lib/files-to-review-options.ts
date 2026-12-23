/** What a market can choose about this widget. */
export interface FilesToReviewOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FILES_TO_REVIEW_DEFAULTS: FilesToReviewOptions = {
  title: 'Files to review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFilesToReviewOptions(
  options: Partial<FilesToReviewOptions> = {},
): FilesToReviewOptions {
  const chosen = { ...FILES_TO_REVIEW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
