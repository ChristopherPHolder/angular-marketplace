/** One line in the studio. */
export interface BestScenarioPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface BestScenarioOptions {
  readonly title: string;
  readonly rows: readonly BestScenarioPoint[];
}

export const BEST_SCENARIO_DEFAULTS: BestScenarioOptions = {
  title: 'Scenarios',
  rows: [
    {
      label: 'Raise plan prices',
      value: 48,
    },
    {
      label: 'Lower commission, more volume',
      value: 45,
    },
    {
      label: 'Keep as it is',
      value: 42,
    },
  ],
};

/** Fills the gaps. */
export function readBestScenarioOptions(
  options: Partial<BestScenarioOptions> = {},
): BestScenarioOptions {
  return { ...BEST_SCENARIO_DEFAULTS, ...options };
}
