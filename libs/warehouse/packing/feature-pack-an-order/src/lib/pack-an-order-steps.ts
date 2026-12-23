import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Pack an order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Parcel',
    schema: {
      fields: [
        {
          name: 'box',
          label: 'Box',
          type: 'choice',
          required: true,
          options: toOptions(['Small', 'Medium', 'Large', 'Pallet']),
        },
        {
          name: 'weightKilograms',
          label: 'Weight in kilograms',
          type: 'number',
          required: true,
          min: 0,
          max: 800,
        },
        {
          name: 'numberParcels',
          label: 'Number of parcels',
          type: 'number',
          required: true,
          min: 1,
          max: 20,
        },
      ],
    },
  },
  {
    name: 'Extras',
    schema: {
      fields: [
        { name: 'fragile', label: 'Fragile', type: 'yes-no' },
        {
          name: 'noteCarrier',
          label: 'A note for the carrier',
          type: 'long-text',
        },
      ],
    },
  },
];
