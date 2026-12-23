import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Define who qualifies” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Offer',
    schema: {
      fields: [
        {
          name: 'guards',
          label: 'What it guards',
          type: 'choice',
          required: true,
          options: toOptions([
            'Pay later',
            'Free delivery',
            'Business prices',
            'Early access',
          ]),
        },
      ],
    },
  },
  {
    name: 'Conditions',
    schema: {
      fields: [
        {
          name: 'lowestNumberOrders',
          label: 'Lowest number of orders',
          type: 'number',
          min: 0,
          max: 1000,
        },
        {
          name: 'accountOlderThan',
          label: 'Account older than days',
          type: 'number',
          min: 0,
          max: 3650,
        },
        { name: 'verifiedOnly', label: 'Verified only', type: 'yes-no' },
      ],
    },
  },
];
