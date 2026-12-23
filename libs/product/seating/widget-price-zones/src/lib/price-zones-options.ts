/** One line in the studio. */
export interface PriceZonesPlan {
  readonly name: string;
  readonly price: number;
  readonly text: string;
  readonly includes: string;
}

/** What a market can choose about this widget. */
export interface PriceZonesOptions {
  readonly title: string;
  readonly plans: readonly PriceZonesPlan[];
}

export const PRICE_ZONES_DEFAULTS: PriceZonesOptions = {
  title: 'Prices by zone',
  plans: [
    {
      name: 'Front stalls',
      price: 68,
      text: 'Close to the stage',
      includes: 'Numbered seats; Programme included',
    },
    {
      name: 'Circle',
      price: 49,
      text: 'The whole stage in view',
      includes: 'Numbered seats; Near the bar',
    },
    {
      name: 'Balcony',
      price: 29,
      text: 'For a smaller budget',
      includes: 'Free choice of seat; Steep stairs',
    },
  ],
};

/** Fills the gaps. */
export function readPriceZonesOptions(
  options: Partial<PriceZonesOptions> = {},
): PriceZonesOptions {
  return { ...PRICE_ZONES_DEFAULTS, ...options };
}
