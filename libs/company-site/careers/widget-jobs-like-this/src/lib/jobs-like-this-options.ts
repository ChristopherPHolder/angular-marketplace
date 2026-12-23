/** What a market can choose about this widget. */
export interface JobsLikeThisOptions {
  readonly heading: string;
  /** How many at most. */
  readonly count: number;
}

export const JOBS_LIKE_THIS_DEFAULTS: JobsLikeThisOptions = {
  heading: 'You might also like',
  count: 3,
};

/** Fills the gaps. */
export function readJobsLikeThisOptions(
  options: Partial<JobsLikeThisOptions> = {},
): JobsLikeThisOptions {
  return { ...JOBS_LIKE_THIS_DEFAULTS, ...options };
}
