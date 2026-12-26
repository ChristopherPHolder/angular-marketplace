import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { BIDDER_VIEWS } from '@marketplace/entities/bidder/ui';

/** Who may bid. */
export const routes = pagesOf(
  {
    domain: 'saleroom/bidders',
    access: 'permission',
    store: BiddersStore,
    views: BIDDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'bidders',
      title: 'Bidders',
      intro: 'Everybody registered for a sale.',
    },
    {
      page: 'detail',
      name: 'bidder',
      title: 'Bidder',
    },
    {
      page: 'ask',
      name: 'register-to-bid',
      title: 'Register to bid',
      intro: 'Register once for each sale.',
      submit: 'Register',
      done: 'We check it, and send your paddle number.',
      steps: [
        {
          name: 'You',
          schema: {
            fields: [
              {
                name: 'fullName',
                label: 'Full name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'phone',
                label: 'Phone',
                type: 'phone',
                required: true,
                autocomplete: 'tel',
              },
              {
                name: 'bid',
                label: 'How you bid',
                type: 'choice',
                required: true,
                options: toOptions([
                  'In the room',
                  'Online',
                  'By phone',
                  'In writing',
                ]),
              },
            ],
          },
        },
        {
          name: 'Limit',
          schema: {
            fields: [
              {
                name: 'highestTotalWant',
                label: 'Highest total you want to spend',
                type: 'number',
                min: 0,
                max: 10000000,
              },
              {
                name: 'iAcceptTerms',
                label: 'I accept the terms of the sale',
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
