import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Log an opportunity” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Log an opportunity',
    schema: {
      fields: [
        { name: 'company', label: 'Company', type: 'text', required: true },
        {
          name: 'theyNeed',
          label: 'What do they need?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'estimatedValue',
          label: 'Estimated value',
          type: 'number',
          min: 0,
          max: 100000000,
        },
        { name: 'expectedClose', label: 'Expected close', type: 'date' },
        {
          name: 'likelihood',
          label: 'Likelihood',
          type: 'choice',
          options: toOptions(['Low', 'Medium', 'High']),
        },
      ],
    },
  },
];
