import { FormStep } from '@marketplace/core/forms/util';

/** What “Log a saving” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Saving',
    schema: {
      fields: [
        {
          name: 'wasNegotiated',
          label: 'What was negotiated?',
          type: 'text',
          required: true,
        },
        {
          name: 'oldYearlyCost',
          label: 'Old yearly cost',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        {
          name: 'newYearlyCost',
          label: 'New yearly cost',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
      ],
    },
  },
  {
    name: 'Evidence',
    schema: {
      fields: [
        { name: 'starts', label: 'Starts', type: 'date', required: true },
        {
          name: 'wasMeasured',
          label: 'How it was measured',
          type: 'long-text',
        },
      ],
    },
  },
];
