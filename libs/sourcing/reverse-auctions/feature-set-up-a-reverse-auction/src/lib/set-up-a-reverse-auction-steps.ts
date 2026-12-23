import { FormStep } from '@marketplace/core/forms/util';

/** What “Set up a reverse auction” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Lot',
    schema: {
      fields: [
        {
          name: 'bought',
          label: 'What is bought',
          type: 'text',
          required: true,
        },
        {
          name: 'startingPrice',
          label: 'Starting price',
          type: 'number',
          required: true,
          min: 1,
          max: 100000000,
        },
        {
          name: 'smallestStepDown',
          label: 'Smallest step down',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Time',
    schema: {
      fields: [
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'opens', label: 'Opens at', type: 'time', required: true },
        {
          name: 'extendLateBids',
          label: 'Extend on late bids',
          type: 'yes-no',
        },
      ],
    },
  },
];
