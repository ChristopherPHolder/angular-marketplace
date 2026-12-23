import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Assess credit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assess credit',
    schema: {
      fields: [
        {
          name: 'customerCompany',
          label: 'Customer company',
          type: 'text',
          required: true,
        },
        {
          name: 'requestedLimit',
          label: 'Requested limit',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'rating',
          label: 'Rating',
          type: 'choice',
          required: true,
          options: toOptions(['Strong', 'Fair', 'Weak']),
        },
        { name: 'sourcesUsed', label: 'Sources used', type: 'long-text' },
      ],
    },
  },
];
