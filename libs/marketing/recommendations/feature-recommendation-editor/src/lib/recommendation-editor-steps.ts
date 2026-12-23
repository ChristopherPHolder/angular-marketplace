import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Recommendation editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Recommendation editor',
    schema: {
      fields: [
        {
          name: 'based',
          label: 'Based on',
          type: 'choice',
          required: true,
          options: toOptions([
            'What was viewed',
            'What was bought',
            'What is new',
          ]),
        },
        {
          name: 'listingsPerRow',
          label: 'Listings per row',
          type: 'number',
          min: 2,
          max: 12,
        },
        {
          name: 'neverShowSomebody',
          label: 'Never show what somebody already bought',
          type: 'yes-no',
        },
      ],
    },
  },
];
