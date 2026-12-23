/** What a market can choose about this widget. */
export interface InvoicesHeldOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const INVOICES_HELD_DEFAULTS: InvoicesHeldOptions = {
  title: 'Bills held back',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInvoicesHeldOptions(
  options: Partial<InvoicesHeldOptions> = {},
): InvoicesHeldOptions {
  const chosen = { ...INVOICES_HELD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
