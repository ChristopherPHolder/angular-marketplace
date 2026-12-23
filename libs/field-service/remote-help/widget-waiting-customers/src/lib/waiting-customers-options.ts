/** What a market can choose about this widget. */
export interface WaitingCustomersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_CUSTOMERS_DEFAULTS: WaitingCustomersOptions = {
  title: 'Waiting customers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingCustomersOptions(
  options: Partial<WaitingCustomersOptions> = {},
): WaitingCustomersOptions {
  const chosen = { ...WAITING_CUSTOMERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
