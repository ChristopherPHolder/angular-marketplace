import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Start a sourcing event” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Event',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'type',
          label: 'Type',
          type: 'choice',
          required: true,
          options: toOptions(['Information', 'Proposal', 'Auction']),
        },
        { name: 'category', label: 'Category', type: 'text' },
      ],
    },
  },
  {
    name: 'Timing',
    schema: {
      fields: [
        { name: 'opens', label: 'Opens', type: 'date', required: true },
        { name: 'closes', label: 'Closes', type: 'date', required: true },
        {
          name: 'expectedSpend',
          label: 'Expected spend',
          type: 'number',
          min: 0,
          max: 100000000,
        },
      ],
    },
  },
];
