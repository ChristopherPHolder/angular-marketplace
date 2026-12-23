/** What a market can choose about this widget. */
export interface UnpaidInvoicesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPAID_INVOICES_DEFAULTS: UnpaidInvoicesOptions = {
  title: 'Unpaid invoices',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnpaidInvoicesOptions(
  options: Partial<UnpaidInvoicesOptions> = {},
): UnpaidInvoicesOptions {
  const chosen = { ...UNPAID_INVOICES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
