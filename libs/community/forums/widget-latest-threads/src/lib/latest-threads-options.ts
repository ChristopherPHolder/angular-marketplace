/** What a market can choose about this widget. */
export interface LatestThreadsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATEST_THREADS_DEFAULTS: LatestThreadsOptions = {
  title: 'Latest in the forums',
  count: 4,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLatestThreadsOptions(
  options: Partial<LatestThreadsOptions> = {},
): LatestThreadsOptions {
  const chosen = { ...LATEST_THREADS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
