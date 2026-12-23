import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create a shipment” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Route',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'recipientAddress',
          label: 'Recipient address',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Parcel',
    schema: {
      fields: [
        {
          name: 'weightKilograms',
          label: 'Weight in kilograms',
          type: 'number',
          required: true,
          min: 0,
          max: 1000,
        },
        { name: 'parcels', label: 'Parcels', type: 'number', min: 1, max: 99 },
        {
          name: 'service',
          label: 'Service',
          type: 'choice',
          required: true,
          options: toOptions(['Standard', 'Express', 'Freight']),
        },
      ],
    },
  },
];
