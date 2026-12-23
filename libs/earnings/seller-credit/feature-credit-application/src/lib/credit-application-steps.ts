import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Credit application” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'How much',
    schema: {
      fields: [
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 500,
          max: 50000,
        },
        {
          name: 'whatFor',
          label: 'What for',
          type: 'choice',
          required: true,
          options: toOptions(['Stock', 'Equipment', 'Ads', 'Something else']),
        },
      ],
    },
  },
  {
    name: 'Back',
    schema: {
      fields: [
        {
          name: 'shareEachSale',
          label: 'Share of each sale in percent',
          type: 'number',
          required: true,
          min: 5,
          max: 30,
        },
        {
          name: 'iAmAllowed',
          label: 'I am allowed to sign for the shop',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
