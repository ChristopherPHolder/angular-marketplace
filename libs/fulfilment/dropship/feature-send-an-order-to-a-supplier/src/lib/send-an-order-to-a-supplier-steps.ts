import { FormStep } from '@marketplace/core/forms/util';

/** What “Send an order to a supplier” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Order',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'supplierName',
          label: 'Supplier name',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'shipNoLater',
          label: 'Ship no later than',
          type: 'date',
          required: true,
        },
        { name: 'plainPackaging', label: 'Plain packaging', type: 'yes-no' },
      ],
    },
  },
];
