import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HolidaysStore } from '@marketplace/seller-success/holidays/data-access';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';

/** Time off without unhappy buyers. */
export const routes = pagesOf(
  {
    domain: 'seller-success/holidays',
    access: 'signed-in',
    store: HolidaysStore,
    views: SELLER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'closures',
      title: 'Closures',
      intro: 'Listings affected while you are away.',
      views: LISTING_VIEWS,
      all: 'listings',
    },
    {
      page: 'detail',
      name: 'closure',
      title: 'Closure',
      views: LISTING_VIEWS,
      one: 'listing',
      all: 'listings',
    },
    {
      page: 'ask',
      name: 'plan-a-closure',
      title: 'Plan a closure',
      intro: 'Say when your shop is shut.',
      submit: 'Plan it',
      done: 'Your closure is planned. Buyers see it.',
      about: 'listing',
      steps: [
        {
          name: 'Closure',
          schema: {
            fields: [
              {
                name: 'firstDay',
                label: 'First day',
                type: 'date',
                required: true,
              },
              {
                name: 'lastDay',
                label: 'Last day',
                type: 'date',
                required: true,
              },
              {
                name: 'ordersDuringClosure',
                label: 'Orders during closure',
                type: 'choice',
                options: toOptions(['Block them', 'Accept and ship later']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'selling-calendar',
      title: 'Selling calendar',
      intro: 'Peaks, holidays and your own closed days.',
      notes: [
        {
          heading: 'Tell early',
          text: 'Buyers forgive a closure they knew about.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-an-away-message',
      title: 'Set an away message',
      intro: 'What buyers read while you are gone.',
      submit: 'Save message',
      done: 'Saved. It shows while you are away.',
      steps: [
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'awayMessage',
                label: 'Away message',
                type: 'long-text',
                required: true,
              },
              {
                name: 'replyAutomatically',
                label: 'Reply automatically',
                type: 'yes-no',
              },
              {
                name: 'showReturnDate',
                label: 'Show return date',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
