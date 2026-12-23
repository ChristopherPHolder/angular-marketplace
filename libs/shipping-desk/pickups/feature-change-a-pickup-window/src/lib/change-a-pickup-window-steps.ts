import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Change a pickup window” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change a pickup window',
    schema: {
      fields: [
        {
          name: 'pickupNumber',
          label: 'Pickup number',
          type: 'text',
          required: true,
        },
        { name: 'newDay', label: 'New day', type: 'date', required: true },
        {
          name: 'newWindow',
          label: 'New window',
          type: 'choice',
          required: true,
          options: toOptions(['Morning', 'Afternoon', 'Late']),
        },
      ],
    },
  },
];
