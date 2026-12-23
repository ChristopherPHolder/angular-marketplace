import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Correct the stock” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        { name: 'place', label: 'Place', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'The count',
    schema: {
      fields: [
        {
          name: 'countedNow',
          label: 'Counted now',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
        {
          name: 'whyDiffer',
          label: 'Why does it differ?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Counting error',
            'Damaged',
            'Lost',
            'Found again',
          ]),
        },
        { name: 'note', label: 'A note', type: 'long-text' },
      ],
    },
  },
];
