/** What a market can choose about this widget. */
export interface WorstProductOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WORST_PRODUCT_DEFAULTS: WorstProductOptions = {
  title: 'Under the lens',
  link: 'Open under the lens',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWorstProductOptions(
  options: Partial<WorstProductOptions> = {},
): WorstProductOptions {
  return { ...WORST_PRODUCT_DEFAULTS, ...options };
}
