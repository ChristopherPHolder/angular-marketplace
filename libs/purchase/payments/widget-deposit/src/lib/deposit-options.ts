/** What a market can choose about this widget. */
export interface DepositOptions {
  readonly title: string;
  readonly text: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEPOSIT_DEFAULTS: DepositOptions = {
  title: 'Pay a deposit',
  text: 'Ten percent now, and nobody else can buy it for seven days. You get it back if it isn’t as described.',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDepositOptions(
  options: Partial<DepositOptions> = {},
): DepositOptions {
  return { ...DEPOSIT_DEFAULTS, ...options };
}
