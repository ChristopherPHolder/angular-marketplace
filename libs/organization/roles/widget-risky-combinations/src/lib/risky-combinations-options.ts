/** One line in the studio. */
export interface RiskyCombinationsTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface RiskyCombinationsOptions {
  readonly title: string;
  readonly topics: readonly RiskyCombinationsTopic[];
}

export const RISKY_COMBINATIONS_DEFAULTS: RiskyCombinationsOptions = {
  title: 'Combinations to avoid',
  topics: [
    {
      title: 'Order and approve',
      text: 'The one who buys should not say yes to it.',
    },
    {
      title: 'Add suppliers and pay them',
      text: 'It opens the door to fraud.',
    },
    {
      title: 'Change roles and approve',
      text: 'Rights should be given by somebody else.',
    },
  ],
};

/** Fills the gaps. */
export function readRiskyCombinationsOptions(
  options: Partial<RiskyCombinationsOptions> = {},
): RiskyCombinationsOptions {
  return { ...RISKY_COMBINATIONS_DEFAULTS, ...options };
}
