import { pagesOf } from '@marketplace/core/kinds/feature';
import { AbsenteeBidsStore } from '@marketplace/saleroom/absentee-bids/data-access';
import { BID_VIEWS } from '@marketplace/entities/bid/ui';

/** Bids left in advance. */
export const routes = pagesOf(
  {
    domain: 'saleroom/absentee-bids',
    access: 'permission',
    store: AbsenteeBidsStore,
    views: BID_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'absentee-bids',
      title: 'Absentee bids',
      intro: 'Bids left by people who will not be there.',
      always: { status: 'leading' },
    },
    {
      page: 'ask',
      name: 'leave-a-bid',
      title: 'Leave a bid',
      intro: 'We bid for you, as low as the others allow.',
      submit: 'Leave the bid',
      done: 'It is noted. We bid for you up to your limit.',
      steps: [
        {
          name: 'Lot',
          schema: {
            fields: [
              {
                name: 'lotNumber',
                label: 'Lot number',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
              {
                name: 'highestBid',
                label: 'Your highest bid',
                type: 'number',
                required: true,
                min: 1,
                max: 10000000,
              },
            ],
          },
        },
        {
          name: 'Contact',
          schema: {
            fields: [
              {
                name: 'phone',
                label: 'Phone',
                type: 'phone',
                required: true,
                autocomplete: 'tel',
              },
              {
                name: 'callMeIf',
                label: 'Call me if the lot passes my limit',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
