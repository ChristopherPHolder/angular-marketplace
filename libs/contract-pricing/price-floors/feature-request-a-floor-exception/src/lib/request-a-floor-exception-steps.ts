import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a floor exception” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a floor exception',
    schema: {
      fields: [
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'requestedPrice',
          label: 'Requested price',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        { name: 'customer', label: 'Customer', type: 'text', required: true },
        {
          name: 'whyWorth',
          label: 'Why it is worth it',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
