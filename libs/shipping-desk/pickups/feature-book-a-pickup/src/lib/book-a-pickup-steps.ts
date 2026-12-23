import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Book a pickup” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'When',
    schema: {
      fields: [
        { name: 'day', label: 'Day', type: 'date', required: true },
        {
          name: 'window',
          label: 'Window',
          type: 'choice',
          required: true,
          options: toOptions(['Morning', 'Afternoon', 'Late']),
        },
      ],
    },
  },
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'parcels',
          label: 'Parcels',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
        { name: 'location', label: 'Location', type: 'text', required: true },
        { name: 'carrier', label: 'Carrier', type: 'text', required: true },
      ],
    },
  },
];
