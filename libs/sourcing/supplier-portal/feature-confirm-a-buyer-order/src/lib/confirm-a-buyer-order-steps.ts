import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Confirm a buyer order” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Confirm a buyer order',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'canDeliverAll',
          label: 'Can you deliver it all?',
          type: 'choice',
          required: true,
          options: toOptions(['Yes', 'In part', 'No']),
        },
        {
          name: 'deliveryDate',
          label: 'Delivery date',
          type: 'date',
          required: true,
        },
        { name: 'comment', label: 'Comment', type: 'long-text' },
      ],
    },
  },
];
