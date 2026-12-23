/** What a market can choose about this widget. */
export interface EarlySalesOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EARLY_SALES_DEFAULTS: EarlySalesOptions = {
  title: 'Newest arrival',
  link: 'Open newest arrival',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readEarlySalesOptions(
  options: Partial<EarlySalesOptions> = {},
): EarlySalesOptions {
  return { ...EARLY_SALES_DEFAULTS, ...options };
}
