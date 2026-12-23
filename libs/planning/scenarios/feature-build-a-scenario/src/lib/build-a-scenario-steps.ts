import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Build a scenario” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Build a scenario',
    schema: {
      fields: [
        {
          name: 'scenarioName',
          label: 'Scenario name',
          type: 'text',
          required: true,
        },
        {
          name: 'changes',
          label: 'What changes?',
          type: 'choice',
          required: true,
          options: toOptions(['Demand', 'Price', 'Lead time', 'Capacity']),
        },
        {
          name: 'byManyPercent',
          label: 'By how many percent',
          type: 'number',
          required: true,
          min: -100,
          max: 500,
        },
      ],
    },
  },
];
