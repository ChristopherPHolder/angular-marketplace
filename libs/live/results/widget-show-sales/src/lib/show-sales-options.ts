/** What a market can choose about this widget. */
export interface ShowSalesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SHOW_SALES_DEFAULTS: ShowSalesOptions = {
  title: 'Show sales',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readShowSalesOptions(
  options: Partial<ShowSalesOptions> = {},
): ShowSalesOptions {
  const chosen = { ...SHOW_SALES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
