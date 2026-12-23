import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Accept a suggestion” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Accept a suggestion',
    schema: {
      fields: [
        { name: 'listing', label: 'Listing', type: 'text', required: true },
        {
          name: 'suggestion',
          label: 'Suggestion',
          type: 'choice',
          required: true,
          options: toOptions([
            'Lower price',
            'Better pictures',
            'Longer offer',
            'Free delivery',
          ]),
        },
        {
          name: 'tryDays',
          label: 'Try for days',
          type: 'number',
          min: 7,
          max: 90,
        },
      ],
    },
  },
];
