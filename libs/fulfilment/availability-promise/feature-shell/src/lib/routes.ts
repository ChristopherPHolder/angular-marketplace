import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AvailabilityPromiseStore } from '@marketplace/fulfilment/availability-promise/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** What we can promise to whom, and by when. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/availability-promise',
    access: 'permission',
    store: AvailabilityPromiseStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'availability-pools',
      title: 'Availability pools',
      intro: 'Stock set aside by channel and place.',
    },
    {
      page: 'detail',
      name: 'availability-pool',
      title: 'Availability pool',
    },
    {
      page: 'ask',
      name: 'set-safety-stock',
      title: 'Set safety stock',
      intro: 'Keep a little aside against miscounts.',
      submit: 'Set it',
      done: 'The buffer is held back from now.',
      about: 'order',
      steps: [
        {
          name: 'Buffer',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'location',
                label: 'Location',
                type: 'text',
                required: true,
              },
              {
                name: 'piecesHoldBack',
                label: 'Pieces to hold back',
                type: 'number',
                required: true,
                min: 0,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Review',
          schema: {
            fields: [
              { name: 'lookAgain', label: 'Look again on', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'promise-accuracy',
      title: 'Promise accuracy',
      intro: 'How often the promised day was kept.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'block-stock-for-a-channel',
      title: 'Block stock for a channel',
      intro: 'Reserve pieces for a launch or a partner.',
      submit: 'Block it',
      done: 'The stock is kept for that channel.',
      about: 'order',
      steps: [
        {
          name: 'Block',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'pieces',
                label: 'Pieces',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Channel',
          schema: {
            fields: [
              {
                name: 'channel',
                label: 'Channel',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Web shop',
                  'Marketplace',
                  'Stores',
                  'Partners',
                ]),
              },
              { name: 'until', label: 'Until', type: 'date', required: true },
            ],
          },
        },
      ],
    },
  ],
);
