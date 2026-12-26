import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReservesHoldsStore } from '@marketplace/commissions/reserves-holds/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** Money kept back for returns and disputes. */
export const routes = pagesOf(
  {
    domain: 'commissions/reserves-holds',
    access: 'permission',
    store: ReservesHoldsStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rolling-reserves',
      title: 'Rolling reserves',
      intro: 'Payments with a part held back.',
    },
    {
      page: 'detail',
      name: 'rolling-reserve',
      title: 'Rolling reserve',
    },
    {
      page: 'ask',
      name: 'set-a-reserve',
      title: 'Set a reserve',
      intro: 'Keep a share back where the risk is high.',
      submit: 'Set the reserve',
      done: 'The reserve applies to new sales of this seller.',
      steps: [
        {
          name: 'Seller',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'shareHeldPercent',
                label: 'Share held in percent',
                type: 'number',
                required: true,
                min: 1,
                max: 50,
              },
            ],
          },
        },
        {
          name: 'Release',
          schema: {
            fields: [
              {
                name: 'heldManyDays',
                label: 'Held for how many days',
                type: 'number',
                required: true,
                min: 7,
                max: 180,
              },
              {
                name: 'reasonShownSeller',
                label: 'Reason shown to the seller',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'reserve-exposure',
      title: 'Reserve exposure',
      intro: 'How much is held against how much could go wrong.',
    },
    {
      page: 'ask',
      name: 'release-a-reserve',
      title: 'Release a reserve',
      intro: 'Give back what no longer needs holding.',
      submit: 'Release the money',
      done: 'The amount joins the next payout.',
      steps: [
        {
          name: 'Reserve',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'amountEuro',
                label: 'Amount in euro',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'whySafeNow',
                label: 'Why it is safe now',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
