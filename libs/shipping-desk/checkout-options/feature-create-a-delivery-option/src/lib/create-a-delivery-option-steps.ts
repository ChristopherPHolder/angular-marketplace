import { FormStep } from '@marketplace/core/forms/util';

/** What “Create a delivery option” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Option',
    schema: {
      fields: [
        {
          name: 'nameShownBuyers',
          label: 'Name shown to buyers',
          type: 'text',
          required: true,
        },
        { name: 'carrier', label: 'Carrier', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Promise',
    schema: {
      fields: [
        {
          name: 'daysArrive',
          label: 'Days to arrive',
          type: 'number',
          required: true,
          min: 0,
          max: 30,
        },
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 0,
          max: 1000,
        },
        {
          name: 'freeAbove',
          label: 'Free above',
          type: 'number',
          min: 0,
          max: 10000,
        },
      ],
    },
  },
];
