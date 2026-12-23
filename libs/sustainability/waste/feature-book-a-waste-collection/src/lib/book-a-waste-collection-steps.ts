import { FormStep } from '@marketplace/core/forms/util';

/** What “Book a waste collection” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Book a waste collection',
    schema: {
      fields: [
        {
          name: 'pickupAddress',
          label: 'Pickup address',
          type: 'text',
          required: true,
        },
        {
          name: 'pickupDay',
          label: 'Pickup day',
          type: 'date',
          required: true,
        },
        {
          name: 'containers',
          label: 'Containers',
          type: 'number',
          min: 1,
          max: 100,
        },
      ],
    },
  },
];
