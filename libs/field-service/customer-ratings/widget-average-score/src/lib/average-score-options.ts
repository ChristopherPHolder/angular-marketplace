/** What a market can choose about this widget. */
export interface AverageScoreOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVERAGE_SCORE_DEFAULTS: AverageScoreOptions = {
  title: 'Latest rating',
  link: 'Open latest rating',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAverageScoreOptions(
  options: Partial<AverageScoreOptions> = {},
): AverageScoreOptions {
  return { ...AVERAGE_SCORE_DEFAULTS, ...options };
}
