/** What a market can choose about this widget. */
export interface LowestScoresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOWEST_SCORES_DEFAULTS: LowestScoresOptions = {
  title: 'Lowest scores',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLowestScoresOptions(
  options: Partial<LowestScoresOptions> = {},
): LowestScoresOptions {
  const chosen = { ...LOWEST_SCORES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
