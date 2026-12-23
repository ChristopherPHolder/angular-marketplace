import { FormStep } from '@marketplace/core/forms/util';

/** What “Book a delivery slot” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Book a delivery slot',
    schema: {
      fields: [
        {
          name: 'deliveryPoint',
          label: 'Delivery point',
          type: 'text',
          required: true,
        },
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'time', label: 'Time', type: 'time', required: true },
        { name: 'pallets', label: 'Pallets', type: 'number', min: 1, max: 60 },
      ],
    },
  },
];
