/** What a market can choose about this widget. */
export interface LastPostingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAST_POSTING_DEFAULTS: LastPostingOptions = {
  title: 'Posted lately',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLastPostingOptions(
  options: Partial<LastPostingOptions> = {},
): LastPostingOptions {
  const chosen = { ...LAST_POSTING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
