/** What a market can choose about this widget. */
export interface CreditLeftOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CREDIT_LEFT_DEFAULTS: CreditLeftOptions = {
  title: 'Credit used',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCreditLeftOptions(
  options: Partial<CreditLeftOptions> = {},
): CreditLeftOptions {
  return { ...CREDIT_LEFT_DEFAULTS, ...options };
}
