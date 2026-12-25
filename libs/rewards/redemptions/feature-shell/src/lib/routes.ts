import { toOptions } from '@marketplace/core/forms/util';
import { REWARD_VIEWS } from '@marketplace/entities/reward/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RedemptionsStore } from '@marketplace/rewards/redemptions/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Points that were turned into something. */
export const routes = pagesOf(
  {
    domain: 'rewards/redemptions',
    access: 'permission',
    store: RedemptionsStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'redemptions',
      title: 'Redemptions',
      intro: 'Each exchange, with its state and value.',
    },
    {
      page: 'detail',
      name: 'redemption',
      title: 'Redemption',
    },
    {
      page: 'ask',
      name: 'reverse-a-redemption',
      title: 'Reverse a redemption',
      intro: 'Undo an exchange that shouldn’t have happened.',
      submit: 'Reverse it',
      done: 'Points are back on the account.',
      about: 'order',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'redemptionNumber',
                label: 'Redemption number',
                type: 'text',
                required: true,
              },
              {
                name: 'why',
                label: 'Why',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Not delivered',
                  'Member’s mistake',
                  'Fraud',
                  'Out of stock',
                ]),
              },
            ],
          },
        },
        {
          name: 'Refund',
          schema: {
            fields: [
              {
                name: 'returnPoints',
                label: 'Return the points',
                type: 'yes-no',
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'redemption-patterns',
      title: 'Redemption patterns',
      intro: 'When members spend, and on what.',
      views: REWARD_VIEWS,
      all: 'rewards',
    },
    {
      page: 'settings',
      name: 'set-redemption-limits',
      title: 'Set redemption limits',
      intro: 'Keep one busy account from emptying the shelf.',
      submit: 'Save',
      done: 'The limits apply to new exchanges.',
      steps: [
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'mostExchangesPer',
                label: 'Most exchanges per member each month',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
              {
                name: 'smallestBalanceExchange',
                label: 'Smallest balance to exchange',
                type: 'number',
                min: 0,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Checks',
          schema: {
            fields: [
              {
                name: 'reviewLargeExchanges',
                label: 'Review large exchanges by hand',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
