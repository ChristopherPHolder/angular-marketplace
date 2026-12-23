import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Order a spare part” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Part',
    schema: {
      fields: [
        {
          name: 'partNumber',
          label: 'Part number',
          type: 'text',
          required: true,
        },
        {
          name: 'many',
          label: 'How many?',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
        { name: 'repair', label: 'For repair', type: 'text' },
      ],
    },
  },
  {
    name: 'Delivery',
    schema: {
      fields: [
        { name: 'neededBy', label: 'Needed by', type: 'date' },
        {
          name: 'urgency',
          label: 'Urgency',
          type: 'choice',
          options: toOptions(['Normal', 'Soon', 'The customer is waiting']),
        },
      ],
    },
  },
];
