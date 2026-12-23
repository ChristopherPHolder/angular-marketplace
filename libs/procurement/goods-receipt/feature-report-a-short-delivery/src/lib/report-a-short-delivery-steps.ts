import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Report a short delivery” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report a short delivery',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'missing',
          label: 'What is missing',
          type: 'text',
          required: true,
        },
        {
          name: 'many',
          label: 'How many?',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        {
          name: 'stillNeeded',
          label: 'Still needed?',
          type: 'choice',
          options: toOptions(['Send the rest', 'Cancel the rest']),
        },
      ],
    },
  },
];
