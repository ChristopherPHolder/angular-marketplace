/** What a market can choose about this widget. */
export interface NextRunsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_RUNS_DEFAULTS: NextRunsOptions = {
  title: 'Running workflows',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextRunsOptions(
  options: Partial<NextRunsOptions> = {},
): NextRunsOptions {
  const chosen = { ...NEXT_RUNS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
