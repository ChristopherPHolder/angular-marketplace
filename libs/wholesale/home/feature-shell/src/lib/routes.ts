import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/wholesale/home/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Orders from dealers, and what holds them back today. */
export const routes = pagesOf(
  {
    domain: 'wholesale/home',
    access: 'permission',
    store: HomeStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'wholesale-orders',
      title: 'Wholesale orders',
      intro: 'Every order from a dealer, with what is paid and what waits.',
    },
    {
      page: 'detail',
      name: 'wholesale-order',
      title: 'Wholesale order',
    },
    {
      page: 'ask',
      name: 'key-in-a-wholesale-order',
      title: 'Key in a wholesale order',
      intro: 'For orders that arrive by phone or at a fair.',
      submit: 'Enter the order',
      done: 'The order is in. The dealer gets a confirmation to check.',
      about: 'order',
      steps: [
        {
          name: 'Dealer',
          schema: {
            fields: [
              {
                name: 'dealerNumber',
                label: 'Dealer number',
                type: 'text',
                required: true,
              },
              {
                name: 'theirOwnOrder',
                label: 'Their own order reference',
                type: 'text',
              },
              { name: 'whoOrdered', label: 'Who ordered', type: 'text' },
            ],
          },
        },
        {
          name: 'Goods',
          schema: {
            fields: [
              {
                name: 'articleNumbersQuantities',
                label: 'Article numbers and quantities',
                type: 'long-text',
                required: true,
              },
              {
                name: 'wantedDeliveryDate',
                label: 'Wanted delivery date',
                type: 'date',
              },
              {
                name: 'partialDeliveryFine',
                label: 'Partial delivery is fine',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'wholesale-today',
      title: 'Wholesale today',
      intro: 'What came in, what ships and what is stuck.',
    },
    {
      page: 'ask',
      name: 'release-held-orders',
      title: 'Release held orders',
      intro:
        'Orders stopped for credit or missing data move on once somebody takes responsibility.',
      submit: 'Release the orders',
      done: 'They are released and go to the warehouse.',
      about: 'order',
      steps: [
        {
          name: 'Which orders',
          schema: {
            fields: [
              {
                name: 'orderNumbers',
                label: 'Order numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'whyTheyWere',
                label: 'Why they were held',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Credit limit',
                  'Overdue invoice',
                  'Missing address',
                  'Price check',
                ]),
              },
            ],
          },
        },
        {
          name: 'Why release now',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
              {
                name: 'shipNextRun',
                label: 'Ship on the next run',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
