import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Check one customer” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Check one customer',
    schema: {
      fields: [
        {
          name: 'eMailCustomer',
          label: 'E-mail of the customer',
          type: 'text',
          required: true,
        },
        {
          name: 'offer',
          label: 'Offer',
          type: 'choice',
          required: true,
          options: toOptions([
            'Pay later',
            'Free delivery',
            'Business prices',
            'Early access',
          ]),
        },
        { name: 'asDay', label: 'As of day', type: 'date' },
      ],
    },
  },
];
