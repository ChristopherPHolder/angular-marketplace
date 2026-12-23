import { FormStep } from '@marketplace/core/forms/util';

/** What “Record a reading” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Record a reading',
    schema: {
      fields: [
        {
          name: 'meterNumber',
          label: 'Meter number',
          type: 'text',
          required: true,
        },
        {
          name: 'valueShown',
          label: 'Value shown',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        { name: 'read', label: 'Read on', type: 'date', required: true },
      ],
    },
  },
];
