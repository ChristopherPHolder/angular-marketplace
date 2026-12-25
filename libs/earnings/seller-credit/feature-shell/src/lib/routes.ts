import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SellerCreditStore } from '@marketplace/earnings/seller-credit/data-access';
import { PAYOUT_VIEWS } from '@marketplace/entities/payout/ui';

/** Money before the sale. */
export const routes = pagesOf(
  {
    domain: 'earnings/seller-credit',
    access: 'permission',
    store: SellerCreditStore,
    views: PAYOUT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'seller-credit',
      title: 'Seller credit',
      intro: 'Buy stock now, and pay it back with your sales.',
      notes: [
        {
          heading: 'What it costs',
          text: 'One fixed fee, known before you take it. No interest, no due date. We keep a tenth of each sale until it is paid back.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'credit-application',
      title: 'Credit application',
      intro: 'You see the full price before you say yes.',
      submit: 'Ask for the credit',
      done: 'We answer within a day.',
      steps: [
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
                options: toOptions([
                  'Stock',
                  'Equipment',
                  'Ads',
                  'Something else',
                ]),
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
      ],
    },
  ],
);
