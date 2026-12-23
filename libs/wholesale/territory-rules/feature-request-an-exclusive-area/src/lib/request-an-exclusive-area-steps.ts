import { FormStep } from '@marketplace/core/forms/util';

/** What “Request an exclusive area” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Area',
    schema: {
      fields: [
        {
          name: 'regionWant',
          label: 'The region you want',
          type: 'text',
          required: true,
        },
        { name: 'postalCodes', label: 'Postal codes', type: 'long-text' },
      ],
    },
  },
  {
    name: 'Your case',
    schema: {
      fields: [
        {
          name: 'whyShouldHave',
          label: 'Why you should have it',
          type: 'long-text',
          required: true,
        },
        {
          name: 'plannedInvestmentEuro',
          label: 'Planned investment in euro',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];
