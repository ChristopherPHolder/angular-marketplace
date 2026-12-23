/** One line in the studio. */
export interface ReviewersRecord {
  readonly part: string;
  readonly who: string;
  readonly state: string;
}

/** What a market can choose about this widget. */
export interface ReviewersOptions {
  readonly title: string;
  readonly rows: readonly ReviewersRecord[];
}

export const REVIEWERS_DEFAULTS: ReviewersOptions = {
  title: 'Reviewers',
  rows: [
    {
      part: 'Figures',
      who: 'Kim Berg',
      state: 'Approved',
    },
    {
      part: 'Risks',
      who: 'Ari Novak',
      state: 'Reading',
    },
    {
      part: 'Outlook',
      who: 'Sam Ortiz',
      state: 'Not started',
    },
  ],
};

/** Fills the gaps. */
export function readReviewersOptions(
  options: Partial<ReviewersOptions> = {},
): ReviewersOptions {
  return { ...REVIEWERS_DEFAULTS, ...options };
}
