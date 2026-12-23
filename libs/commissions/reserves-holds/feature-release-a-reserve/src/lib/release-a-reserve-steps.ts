import { FormStep } from '@marketplace/core/forms/util';

/** What “Release a reserve” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Release a reserve',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'amountEuro',
          label: 'Amount in euro',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'whySafeNow',
          label: 'Why it is safe now',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
