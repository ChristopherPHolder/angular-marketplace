/** One line in the studio. */
export interface EffectiveRateFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface EffectiveRateOptions {
  readonly title: string;
  readonly facts: readonly EffectiveRateFact[];
}

export const EFFECTIVE_RATE_DEFAULTS: EffectiveRateOptions = {
  title: 'Effective rate',
  facts: [
    {
      name: 'Listed rate',
      value: '12 %',
      note: 'Before any discount',
    },
    {
      name: 'Effective rate',
      value: '10.4 %',
      note: 'After plans and waivers',
    },
    {
      name: 'Change on last month',
      value: '−0.2 %',
      note: 'Mostly new waivers',
    },
  ],
};

/** Fills the gaps. */
export function readEffectiveRateOptions(
  options: Partial<EffectiveRateOptions> = {},
): EffectiveRateOptions {
  return { ...EFFECTIVE_RATE_DEFAULTS, ...options };
}
