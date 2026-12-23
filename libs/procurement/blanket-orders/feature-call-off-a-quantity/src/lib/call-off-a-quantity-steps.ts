import { FormStep } from '@marketplace/core/forms/util';

/** What “Call off a quantity” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Call off a quantity',
    schema: {
      fields: [
        {
          name: 'blanketOrderNumber',
          label: 'Blanket order number',
          type: 'text',
          required: true,
        },
        {
          name: 'quantity',
          label: 'Quantity',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        {
          name: 'deliverBy',
          label: 'Deliver by',
          type: 'date',
          required: true,
        },
        { name: 'deliveryPoint', label: 'Delivery point', type: 'text' },
      ],
    },
  },
];
