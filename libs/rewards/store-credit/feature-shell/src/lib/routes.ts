import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';
import { LEDGER_ENTRY_VIEWS } from '@marketplace/entities/ledger-entry/ui';

/** Money held on account, to be spent here. */
export const routes = pagesOf(
  {
    domain: 'rewards/store-credit',
    access: 'permission',
    store: StoreCreditStore,
    views: LEDGER_ENTRY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'credit-balances',
      title: 'Credit balances',
      intro: 'Entries that add to or spend credit.',
    },
    {
      page: 'detail',
      name: 'credit-account',
      title: 'Credit account',
      views: USER_VIEWS,
      one: 'user',
      all: 'users',
    },
    {
      page: 'ask',
      name: 'issue-store-credit',
      title: 'Issue store credit',
      intro: 'Give money back without sending it away.',
      submit: 'Issue it',
      done: 'The credit is available at once.',
      about: 'user',
      steps: [
        {
          name: 'Credit',
          schema: {
            fields: [
              {
                name: 'customerEMail',
                label: 'Customer e-mail',
                type: 'text',
                required: true,
              },
              {
                name: 'amountEuros',
                label: 'Amount in euros',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'why',
                label: 'Why',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Return',
                  'Goodwill',
                  'Gift',
                  'Price difference',
                ]),
              },
              { name: 'expires', label: 'Expires', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'credit-liability',
      title: 'Credit liability',
      intro: 'What the market still owes in credit, by age.',
    },
    {
      page: 'ask',
      name: 'merge-balances',
      title: 'Merge balances',
      intro: 'For somebody who ended up with two accounts.',
      submit: 'Merge them',
      done: 'The balances are on one account.',
      about: 'user',
      steps: [
        {
          name: 'Accounts',
          schema: {
            fields: [
              {
                name: 'keepThisAccount',
                label: 'Keep this account',
                type: 'text',
                required: true,
              },
              {
                name: 'moveFromThis',
                label: 'Move from this account',
                type: 'text',
                required: true,
              },
              {
                name: 'holderAgreed',
                label: 'The holder agreed',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
