import { FormStep } from '@marketplace/core/forms/util';

/** What “Account plan” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Account',
    schema: {
      fields: [
        { name: 'company', label: 'Company', type: 'text', required: true },
        { name: 'nextReview', label: 'Next review', type: 'date' },
      ],
    },
  },
  {
    name: 'Plan',
    schema: {
      fields: [
        {
          name: 'goalYear',
          label: 'Goal for the year',
          type: 'long-text',
          required: true,
        },
        { name: 'biggestRisk', label: 'Biggest risk', type: 'long-text' },
        {
          name: 'expectedSales',
          label: 'Expected sales',
          type: 'number',
          min: 0,
          max: 100000000,
        },
      ],
    },
  },
];
