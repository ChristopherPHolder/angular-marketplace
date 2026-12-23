import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a freight quote” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Route',
    schema: {
      fields: [
        { name: 'from', label: 'From', type: 'text', required: true },
        { name: 'to', label: 'To', type: 'text', required: true },
        { name: 'ready', label: 'Ready on', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Load',
    schema: {
      fields: [
        {
          name: 'pallets',
          label: 'Pallets',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
        {
          name: 'totalWeightKilograms',
          label: 'Total weight in kilograms',
          type: 'number',
          required: true,
          min: 50,
          max: 40000,
        },
        { name: 'tailLiftNeeded', label: 'Tail lift needed', type: 'yes-no' },
      ],
    },
  },
];
