/** What a market can choose about this widget. */
export interface DisputedDepositsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DISPUTED_DEPOSITS_DEFAULTS: DisputedDepositsOptions = {
  title: 'Disputed deposits',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDisputedDepositsOptions(
  options: Partial<DisputedDepositsOptions> = {},
): DisputedDepositsOptions {
  const chosen = { ...DISPUTED_DEPOSITS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
