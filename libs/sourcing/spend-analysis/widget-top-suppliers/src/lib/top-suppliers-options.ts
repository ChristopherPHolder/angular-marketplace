/** What a market can choose about this widget. */
export interface TopSuppliersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_SUPPLIERS_DEFAULTS: TopSuppliersOptions = {
  title: 'Suppliers we rely on',
  count: 10,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopSuppliersOptions(
  options: Partial<TopSuppliersOptions> = {},
): TopSuppliersOptions {
  const chosen = { ...TOP_SUPPLIERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
