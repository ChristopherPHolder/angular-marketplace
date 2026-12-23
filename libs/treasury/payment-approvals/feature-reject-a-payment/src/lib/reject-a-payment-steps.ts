import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Reject a payment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reject a payment',
    schema: {
      fields: [
        {
          name: 'paymentReference',
          label: 'Payment reference',
          type: 'text',
          required: true,
        },
        {
          name: 'whyStop',
          label: 'Why stop it?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Wrong amount',
            'Wrong account',
            'Not due',
            'Suspicious',
          ]),
        },
      ],
    },
  },
];
