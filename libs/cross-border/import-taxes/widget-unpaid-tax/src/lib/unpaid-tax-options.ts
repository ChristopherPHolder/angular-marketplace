/** What a market can choose about this widget. */
export interface UnpaidTaxOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPAID_TAX_DEFAULTS: UnpaidTaxOptions = {
  title: 'Unpaid tax',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnpaidTaxOptions(
  options: Partial<UnpaidTaxOptions> = {},
): UnpaidTaxOptions {
  const chosen = { ...UNPAID_TAX_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
