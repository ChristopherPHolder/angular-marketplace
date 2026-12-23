/** One line in the studio. */
export interface NextTierRecord {
  readonly from: number;
  readonly off: number;
  readonly name: string;
}

/** What a market can choose about this widget. */
export interface NextTierOptions {
  readonly title: string;
  readonly rows: readonly NextTierRecord[];
}

export const NEXT_TIER_DEFAULTS: NextTierOptions = {
  title: 'Tiers and what they give',
  rows: [
    {
      from: 0,
      off: 0,
      name: 'Standard',
    },
    {
      from: 10000,
      off: 5,
      name: 'Silver',
    },
    {
      from: 50000,
      off: 9,
      name: 'Gold',
    },
    {
      from: 200000,
      off: 14,
      name: 'Platinum',
    },
  ],
};

/** Fills the gaps. */
export function readNextTierOptions(
  options: Partial<NextTierOptions> = {},
): NextTierOptions {
  return { ...NEXT_TIER_DEFAULTS, ...options };
}
