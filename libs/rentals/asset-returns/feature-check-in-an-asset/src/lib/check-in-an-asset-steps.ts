import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Check in an asset” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Check in an asset',
    schema: {
      fields: [
        {
          name: 'rentalBeingClosed',
          label: 'Rental being closed',
          type: 'text',
          required: true,
        },
        {
          name: 'meterReturn',
          label: 'Meter at return',
          type: 'number',
          min: 0,
          max: 1000000,
        },
        {
          name: 'state',
          label: 'State',
          type: 'choice',
          required: true,
          options: toOptions(['Fine', 'Needs cleaning', 'Damaged']),
        },
      ],
    },
  },
];
