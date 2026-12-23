import { FormStep } from '@marketplace/core/forms/util';

/** What “Retire a product” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Retire a product',
    schema: {
      fields: [
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'lastSalesDay',
          label: 'Last sales day',
          type: 'date',
          required: true,
        },
        { name: 'sellOffStock', label: 'Sell off stock', type: 'yes-no' },
        { name: 'successorNumber', label: 'Successor number', type: 'text' },
      ],
    },
  },
];
