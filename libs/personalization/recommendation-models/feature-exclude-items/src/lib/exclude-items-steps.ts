import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Exclude items” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Items',
    schema: {
      fields: [
        {
          name: 'articleNumbersCategories',
          label: 'Article numbers or categories',
          type: 'long-text',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Out of season',
            'Sensitive',
            'Poor quality',
            'Legal',
          ]),
        },
      ],
    },
  },
  {
    name: 'Span',
    schema: {
      fields: [{ name: 'until', label: 'Until', type: 'date' }],
    },
  },
];
