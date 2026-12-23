/** What a market can choose about this widget. */
export interface ProductHotspotsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRODUCT_HOTSPOTS_DEFAULTS: ProductHotspotsOptions = {
  title: 'Product hotspots',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readProductHotspotsOptions(
  options: Partial<ProductHotspotsOptions> = {},
): ProductHotspotsOptions {
  const chosen = { ...PRODUCT_HOTSPOTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
