/** What a market can choose about this widget. */
export interface FrequentFailuresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FREQUENT_FAILURES_DEFAULTS: FrequentFailuresOptions = {
  title: 'In for repair',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFrequentFailuresOptions(
  options: Partial<FrequentFailuresOptions> = {},
): FrequentFailuresOptions {
  const chosen = { ...FREQUENT_FAILURES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
