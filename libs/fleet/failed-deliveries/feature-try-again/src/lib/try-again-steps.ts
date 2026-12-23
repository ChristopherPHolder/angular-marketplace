import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Try again” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'When',
    schema: {
      fields: [
        { name: 'newDay', label: 'New day', type: 'date', required: true },
        {
          name: 'timeDay',
          label: 'Time of day',
          type: 'choice',
          options: toOptions(['Morning', 'Afternoon', 'Evening']),
        },
      ],
    },
  },
  {
    name: 'Instructions',
    schema: {
      fields: [
        { name: 'whereMayWe', label: 'Where may we leave it?', type: 'text' },
        {
          name: 'messageDriver',
          label: 'Message to the driver',
          type: 'long-text',
        },
      ],
    },
  },
];
