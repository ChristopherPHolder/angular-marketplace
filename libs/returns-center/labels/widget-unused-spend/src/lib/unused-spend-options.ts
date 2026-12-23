/** What a market can choose about this widget. */
export interface UnusedSpendOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNUSED_SPEND_DEFAULTS: UnusedSpendOptions = {
  title: 'Spend by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnusedSpendOptions(
  options: Partial<UnusedSpendOptions> = {},
): UnusedSpendOptions {
  const chosen = { ...UNUSED_SPEND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
