import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PayoutsStore } from '@marketplace/earnings/payouts/data-access';
import { PAYOUT_VIEWS } from '@marketplace/entities/payout/ui';

/** Money on its way to the bank. */
export const routes = pagesOf(
  {
    domain: 'earnings/payouts',
    access: 'permission',
    store: PayoutsStore,
    views: PAYOUT_VIEWS,
    actions: [
      { name: 'identity.confirm', label: 'Confirm it is you', icon: 'lock' },
    ],
  },
  [
    {
      page: 'list',
      name: 'payouts',
      title: 'Payouts',
      intro: 'What went to your bank, and what is next.',
    },
    {
      page: 'detail',
      name: 'payout',
      title: 'Payout',
    },
    {
      page: 'settings',
      name: 'payout-account',
      title: 'Payout account',
      intro: 'Where your money goes.',
      submit: 'Save the account',
      done: 'Saved. We send one cent to check it.',
      steps: [
        {
          name: 'Account',
          schema: {
            fields: [
              {
                name: 'nameOwner',
                label: 'Name of the owner',
                type: 'text',
                required: true,
              },
              {
                name: 'accountNumber',
                label: 'Account number',
                type: 'text',
                required: true,
              },
              { name: 'bank', label: 'Bank', type: 'text' },
            ],
          },
        },
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'often',
                label: 'How often',
                type: 'choice',
                options: toOptions(['Every day', 'Every week', 'Every month']),
              },
              {
                name: 'notBelow',
                label: 'Not below',
                type: 'number',
                min: 1,
                max: 1000,
              },
            ],
          },
        },
      ],
    },
  ],
);
