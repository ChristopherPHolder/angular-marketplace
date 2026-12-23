/** One line in the studio. */
export interface WeightedRankingRecord {
  readonly name: string;
  readonly weight: number;
  readonly how: string;
}

/** What a market can choose about this widget. */
export interface WeightedRankingOptions {
  readonly title: string;
  readonly rows: readonly WeightedRankingRecord[];
}

export const WEIGHTED_RANKING_DEFAULTS: WeightedRankingOptions = {
  title: 'How proposals are weighed',
  rows: [
    {
      name: 'Price',
      weight: 40,
      how: 'Lowest price scores full',
    },
    {
      name: 'Quality',
      weight: 30,
      how: 'Samples and references',
    },
    {
      name: 'Delivery',
      weight: 20,
      how: 'Days and reliability',
    },
    {
      name: 'Sustainability',
      weight: 10,
      how: 'Certificates',
    },
  ],
};

/** Fills the gaps. */
export function readWeightedRankingOptions(
  options: Partial<WeightedRankingOptions> = {},
): WeightedRankingOptions {
  return { ...WEIGHTED_RANKING_DEFAULTS, ...options };
}
