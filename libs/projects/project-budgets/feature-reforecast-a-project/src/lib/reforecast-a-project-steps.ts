import { FormStep } from '@marketplace/core/forms/util';

/** What “Reforecast a project” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reforecast a project',
    schema: {
      fields: [
        {
          name: 'budgetTitle',
          label: 'Budget title',
          type: 'text',
          required: true,
        },
        {
          name: 'expectedTotal',
          label: 'Expected total',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        {
          name: 'changed',
          label: 'What changed?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
