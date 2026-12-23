import { FormStep } from '@marketplace/core/forms/util';

/** What “Connect a carrier account” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Connect a carrier account',
    schema: {
      fields: [
        {
          name: 'carrierName',
          label: 'Carrier name',
          type: 'text',
          required: true,
        },
        {
          name: 'accountNumber',
          label: 'Account number',
          type: 'text',
          required: true,
        },
        {
          name: 'testLabelFirst',
          label: 'Test with a label first',
          type: 'yes-no',
        },
      ],
    },
  },
];
