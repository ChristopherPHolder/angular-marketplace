/** What a market can choose about this widget. */
export interface BrandVisitsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BRAND_VISITS_DEFAULTS: BrandVisitsOptions = {
  title: 'Visited brand pages',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBrandVisitsOptions(
  options: Partial<BrandVisitsOptions> = {},
): BrandVisitsOptions {
  return { ...BRAND_VISITS_DEFAULTS, ...options };
}
