/** What a market can choose about this widget. */
export interface OverdueSuppliersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_SUPPLIERS_DEFAULTS: OverdueSuppliersOptions = {
  title: 'Suppliers to chase',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverdueSuppliersOptions(
  options: Partial<OverdueSuppliersOptions> = {},
): OverdueSuppliersOptions {
  const chosen = { ...OVERDUE_SUPPLIERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
