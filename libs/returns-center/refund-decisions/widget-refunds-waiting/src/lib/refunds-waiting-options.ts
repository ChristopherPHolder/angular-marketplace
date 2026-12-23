/** What a market can choose about this widget. */
export interface RefundsWaitingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REFUNDS_WAITING_DEFAULTS: RefundsWaitingOptions = {
  title: 'Refunds waiting',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRefundsWaitingOptions(
  options: Partial<RefundsWaitingOptions> = {},
): RefundsWaitingOptions {
  const chosen = { ...REFUNDS_WAITING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
