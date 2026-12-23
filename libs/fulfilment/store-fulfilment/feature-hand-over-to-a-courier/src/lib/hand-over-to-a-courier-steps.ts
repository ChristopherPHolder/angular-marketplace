import { FormStep } from '@marketplace/core/forms/util';

/** What “Hand over to a courier” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Hand over to a courier',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'courierName',
          label: 'Courier name',
          type: 'text',
          required: true,
        },
        {
          name: 'parcelsHandedOver',
          label: 'Parcels handed over',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
      ],
    },
  },
];
