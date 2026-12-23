/** What a market can choose about this widget. */
export interface MarginWarningsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const MARGIN_WARNINGS_DEFAULTS: MarginWarningsOptions = {
  title: 'Watch the margins',
  text: 'Discounts above 25 % should be checked against costs.',
  link: 'See price lists',
  path: 'contract-pricing/tiers',
  canClose: true,
};

/** Fills the gaps. */
export function readMarginWarningsOptions(
  options: Partial<MarginWarningsOptions> = {},
): MarginWarningsOptions {
  return { ...MARGIN_WARNINGS_DEFAULTS, ...options };
}
