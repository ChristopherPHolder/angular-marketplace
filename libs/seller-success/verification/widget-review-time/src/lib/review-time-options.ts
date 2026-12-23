/** One line in the studio. */
export interface ReviewTimeStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ReviewTimeOptions {
  readonly title: string;
  readonly steps: readonly ReviewTimeStep[];
}

export const REVIEW_TIME_DEFAULTS: ReviewTimeOptions = {
  title: 'How long the check takes',
  steps: [
    {
      title: 'Upload',
      text: 'Clear pictures of the documents.',
    },
    {
      title: 'Check',
      text: 'Usually two working days.',
    },
    {
      title: 'Badge',
      text: 'It appears on your profile.',
    },
  ],
};

/** Fills the gaps. */
export function readReviewTimeOptions(
  options: Partial<ReviewTimeOptions> = {},
): ReviewTimeOptions {
  return { ...REVIEW_TIME_DEFAULTS, ...options };
}
