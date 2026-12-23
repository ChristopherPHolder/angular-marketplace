import { FormStep } from '@marketplace/core/forms/util';

/** What “Create a manual order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Customer',
    schema: {
      fields: [
        {
          name: 'customerEMail',
          label: 'Customer e-mail',
          type: 'text',
          required: true,
        },
        {
          name: 'deliveryAddress',
          label: 'Delivery address',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Goods',
    schema: {
      fields: [
        {
          name: 'itemNumbersQuantities',
          label: 'Item numbers and quantities',
          type: 'long-text',
          required: true,
        },
        { name: 'shipBy', label: 'Ship by', type: 'date' },
      ],
    },
  },
];
