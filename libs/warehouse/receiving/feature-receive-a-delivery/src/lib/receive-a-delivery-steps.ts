import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Receive a delivery” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which delivery',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'numberDeliveryNote',
          label: 'Number on the delivery note',
          type: 'text',
        },
      ],
    },
  },
  {
    name: 'What arrived',
    schema: {
      fields: [
        {
          name: 'parcelsCounted',
          label: 'Parcels counted',
          type: 'number',
          required: true,
          min: 1,
          max: 500,
        },
        {
          name: 'condition',
          label: 'Condition',
          type: 'choice',
          required: true,
          options: toOptions(['All fine', 'Some damaged', 'Some missing']),
        },
        { name: 'remarks', label: 'Remarks', type: 'long-text' },
      ],
    },
  },
];
