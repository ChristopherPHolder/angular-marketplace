import { FormStep } from '@marketplace/core/forms/util';

/** What “Describe a lot” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Describe a lot',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'description',
          label: 'Description',
          type: 'long-text',
          required: true,
        },
        {
          name: 'number',
          label: 'Lot number',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'estimate',
          label: 'Estimate',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'startingPrice',
          label: 'Starts at',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'reserve', label: 'Not below', type: 'number', min: 0 },
        { name: 'closesAt', label: 'Closes', type: 'date', required: true },
      ],
    },
  },
];
