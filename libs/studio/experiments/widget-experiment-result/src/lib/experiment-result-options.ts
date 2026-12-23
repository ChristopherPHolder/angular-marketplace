/** One line in the studio. */
export interface ExperimentResultPart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ExperimentResultOptions {
  readonly title: string;
  readonly parts: readonly ExperimentResultPart[];
}

export const EXPERIMENT_RESULT_DEFAULTS: ExperimentResultOptions = {
  title: 'Experiment result',
  parts: [
    {
      name: 'Clicks',
      share: 72,
      text: 'The new version is clicked more',
    },
    {
      name: 'Orders',
      share: 55,
      text: 'About the same as before',
    },
    {
      name: 'Returns',
      share: 66,
      text: 'Slightly fewer',
    },
  ],
};

/** Fills the gaps. */
export function readExperimentResultOptions(
  options: Partial<ExperimentResultOptions> = {},
): ExperimentResultOptions {
  return { ...EXPERIMENT_RESULT_DEFAULTS, ...options };
}
