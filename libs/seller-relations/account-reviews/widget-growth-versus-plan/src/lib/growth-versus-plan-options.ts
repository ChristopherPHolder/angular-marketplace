/** One line in the studio. */
export interface GrowthVersusPlanFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface GrowthVersusPlanOptions {
  readonly title: string;
  readonly facts: readonly GrowthVersusPlanFact[];
}

export const GROWTH_VERSUS_PLAN_DEFAULTS: GrowthVersusPlanOptions = {
  title: 'Growth against plan',
  facts: [
    {
      name: 'Planned growth',
      value: '12 %',
      note: 'Agreed in spring',
    },
    {
      name: 'Actual growth',
      value: '14.5 %',
      note: 'So far this year',
    },
    {
      name: 'Accounts behind',
      value: '7',
      note: 'Worth a visit',
    },
  ],
};

/** Fills the gaps. */
export function readGrowthVersusPlanOptions(
  options: Partial<GrowthVersusPlanOptions> = {},
): GrowthVersusPlanOptions {
  return { ...GROWTH_VERSUS_PLAN_DEFAULTS, ...options };
}
