/** What a market can choose about this widget. */
export interface CompletenessOfProductsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMPLETENESS_OF_PRODUCTS_DEFAULTS: CompletenessOfProductsOptions =
  {
    title: 'Completeness of products',
    whenEmpty: 'say',
  };

/** Fills the gaps. */
export function readCompletenessOfProductsOptions(
  options: Partial<CompletenessOfProductsOptions> = {},
): CompletenessOfProductsOptions {
  return { ...COMPLETENESS_OF_PRODUCTS_DEFAULTS, ...options };
}
