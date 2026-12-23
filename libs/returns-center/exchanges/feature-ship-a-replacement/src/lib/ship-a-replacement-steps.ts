import { FormStep } from '@marketplace/core/forms/util';

/** What “Ship a replacement” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Shipment',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'itemSend',
          label: 'Item to send',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Care',
    schema: {
      fields: [
        {
          name: 'waitReturnBe',
          label: 'Wait for the return to be scanned',
          type: 'yes-no',
        },
        { name: 'expressDelivery', label: 'Express delivery', type: 'yes-no' },
      ],
    },
  },
];
