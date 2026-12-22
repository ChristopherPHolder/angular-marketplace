/** What a market can choose about this widget. */
export interface PerformanceScoreOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PERFORMANCE_SCORE_DEFAULTS: PerformanceScoreOptions = {
  title: 'Your score',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPerformanceScoreOptions(
  options: Partial<PerformanceScoreOptions> = {},
): PerformanceScoreOptions {
  return { ...PERFORMANCE_SCORE_DEFAULTS, ...options };
}
