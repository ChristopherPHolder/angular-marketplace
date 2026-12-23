/** What a market can choose about this widget. */
export interface WaitingValuationOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_VALUATION_DEFAULTS: WaitingValuationOptions = {
  title: 'Waiting for a value',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingValuationOptions(
  options: Partial<WaitingValuationOptions> = {},
): WaitingValuationOptions {
  const chosen = { ...WAITING_VALUATION_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
