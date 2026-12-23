import { FormStep } from '@marketplace/core/forms/util';

/** What “Duplicate a quote” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Duplicate a quote',
    schema: {
      fields: [
        {
          name: 'quoteCopy',
          label: 'Quote to copy',
          type: 'text',
          required: true,
        },
        {
          name: 'newCustomer',
          label: 'New customer',
          type: 'text',
          required: true,
        },
        { name: 'refreshPrices', label: 'Refresh prices', type: 'yes-no' },
      ],
    },
  },
];
