import { FormStep } from '@marketplace/core/forms/util';

/** What “Request a guarantee” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request a guarantee',
    schema: {
      fields: [
        {
          name: 'beneficiary',
          label: 'Beneficiary',
          type: 'text',
          required: true,
        },
        {
          name: 'amountGuaranteed',
          label: 'Amount guaranteed',
          type: 'number',
          required: true,
          min: 100,
          max: 100000000,
        },
        { name: 'expires', label: 'Expires on', type: 'date', required: true },
        {
          name: 'secures',
          label: 'What it secures',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
