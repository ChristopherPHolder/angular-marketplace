/** What a market can choose about this widget. */
export interface BalanceCardOptions {
  readonly title: string;
}

export const BALANCE_CARD_DEFAULTS: BalanceCardOptions = {
  title: 'Your balance',
};

/** Fills the gaps. */
export function readBalanceCardOptions(
  options: Partial<BalanceCardOptions> = {},
): BalanceCardOptions {
  return { ...BALANCE_CARD_DEFAULTS, ...options };
}
