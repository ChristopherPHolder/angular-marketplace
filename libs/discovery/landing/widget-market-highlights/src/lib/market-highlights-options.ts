/** What a market can choose about this widget. */
export interface MarketHighlightsOptions {
  readonly title: string;
}

export const MARKET_HIGHLIGHTS_DEFAULTS: MarketHighlightsOptions = {
  title: 'This market right now',
};

/** Fills the gaps. */
export function readMarketHighlightsOptions(
  options: Partial<MarketHighlightsOptions> = {},
): MarketHighlightsOptions {
  return { ...MARKET_HIGHLIGHTS_DEFAULTS, ...options };
}
