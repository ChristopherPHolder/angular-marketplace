/** What a market can choose about this widget. */
export interface UnansweredSuppliersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNANSWERED_SUPPLIERS_DEFAULTS: UnansweredSuppliersOptions = {
  title: 'Suppliers yet to answer',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnansweredSuppliersOptions(
  options: Partial<UnansweredSuppliersOptions> = {},
): UnansweredSuppliersOptions {
  const chosen = { ...UNANSWERED_SUPPLIERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
