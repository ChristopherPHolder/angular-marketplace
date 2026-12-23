import { FormStep } from '@marketplace/core/forms/util';

/** What “Ask to buy something” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'title',
          label: 'What is needed',
          type: 'text',
          required: true,
        },
        { name: 'reason', label: 'Why', type: 'long-text' },
        { name: 'answer', label: 'Why not', type: 'long-text' },
        {
          name: 'quantity',
          label: 'How many',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'unitPrice',
          label: 'Price of one',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'neededBy', label: 'Needed by', type: 'date' },
      ],
    },
  },
];
