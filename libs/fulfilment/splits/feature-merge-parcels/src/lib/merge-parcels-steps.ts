import { FormStep } from '@marketplace/core/forms/util';

/** What “Merge parcels” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Merge parcels',
    schema: {
      fields: [
        {
          name: 'trackingNumbers',
          label: 'Tracking numbers',
          type: 'long-text',
          required: true,
        },
        {
          name: 'waitMostDays',
          label: 'Wait at most days',
          type: 'number',
          min: 0,
          max: 7,
        },
      ],
    },
  },
];
