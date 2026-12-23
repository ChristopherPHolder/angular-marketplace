import { FormStep } from '@marketplace/core/forms/util';

/** What “Convert to an order” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Convert to an order',
    schema: {
      fields: [
        {
          name: 'quoteNumber',
          label: 'Quote number',
          type: 'text',
          required: true,
        },
        {
          name: 'customersPurchaseOrder',
          label: 'Customer’s purchase order number',
          type: 'text',
        },
        { name: 'deliverBy', label: 'Deliver by', type: 'date' },
        {
          name: 'splitIntoSeveral',
          label: 'Split into several deliveries',
          type: 'yes-no',
        },
      ],
    },
  },
];
