/** What a market can choose about this widget. */
export interface OverdueInvoicesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_INVOICES_DEFAULTS: OverdueInvoicesOptions = {
  title: 'Overdue invoices',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverdueInvoicesOptions(
  options: Partial<OverdueInvoicesOptions> = {},
): OverdueInvoicesOptions {
  const chosen = { ...OVERDUE_INVOICES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
