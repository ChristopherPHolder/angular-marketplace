/** What a market can choose about this widget. */
export interface TrialsEndingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRIALS_ENDING_DEFAULTS: TrialsEndingOptions = {
  title: 'Trials that end',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTrialsEndingOptions(
  options: Partial<TrialsEndingOptions> = {},
): TrialsEndingOptions {
  const chosen = { ...TRIALS_ENDING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
