/** Something people may type in. */
export interface FeeEstimateExample {
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface FeeEstimateOptions {
  readonly title: string;
  readonly question: string;
  readonly examples: readonly FeeEstimateExample[];
}

export const FEE_ESTIMATE_DEFAULTS: FeeEstimateOptions = {
  title: 'What would you pay?',
  question: 'Price you would ask',
  examples: [
    {
      text: '250',
    },
    {
      text: '40',
    },
  ],
};

/** Fills the gaps. */
export function readFeeEstimateOptions(
  options: Partial<FeeEstimateOptions> = {},
): FeeEstimateOptions {
  return { ...FEE_ESTIMATE_DEFAULTS, ...options };
}
