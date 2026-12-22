/** What a market can choose about this widget. */
export interface ProductHeroOptions {
  readonly show: 'most-wanted' | 'newest';
  readonly label: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRODUCT_HERO_DEFAULTS: ProductHeroOptions = {
  show: 'most-wanted',
  label: 'Have a closer look',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readProductHeroOptions(
  options: Partial<ProductHeroOptions> = {},
): ProductHeroOptions {
  return { ...PRODUCT_HERO_DEFAULTS, ...options };
}
