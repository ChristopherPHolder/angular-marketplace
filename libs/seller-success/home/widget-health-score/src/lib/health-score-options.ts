/** What a market can choose about this widget. */
export interface HealthScoreOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const HEALTH_SCORE_DEFAULTS: HealthScoreOptions = {
  title: 'Account health',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readHealthScoreOptions(
  options: Partial<HealthScoreOptions> = {},
): HealthScoreOptions {
  return { ...HEALTH_SCORE_DEFAULTS, ...options };
}
