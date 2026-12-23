/** What a market can choose about this widget. */
export interface LongestWaitOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LONGEST_WAIT_DEFAULTS: LongestWaitOptions = {
  title: 'Waiting longest',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLongestWaitOptions(
  options: Partial<LongestWaitOptions> = {},
): LongestWaitOptions {
  const chosen = { ...LONGEST_WAIT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
