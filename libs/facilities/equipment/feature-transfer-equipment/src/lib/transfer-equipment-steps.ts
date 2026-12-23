import { FormStep } from '@marketplace/core/forms/util';

/** What “Transfer equipment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Transfer equipment',
    schema: {
      fields: [
        {
          name: 'equipmentTag',
          label: 'Equipment tag',
          type: 'text',
          required: true,
        },
        {
          name: 'newLocation',
          label: 'New location',
          type: 'text',
          required: true,
        },
        { name: 'dayMove', label: 'Day of the move', type: 'date' },
      ],
    },
  },
];
