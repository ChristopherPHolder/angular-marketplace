import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AllocationsStore } from '@marketplace/wholesale/allocations/data-access';
import { STOCK_ITEM_VIEWS } from '@marketplace/entities/stock-item/ui';

/** Who gets how much when there isn't enough. */
export const routes = pagesOf(
  {
    domain: 'wholesale/allocations',
    access: 'permission',
    store: AllocationsStore,
    views: STOCK_ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'allocations',
      title: 'Allocations',
      intro: 'Scarce stock and the share held for each dealer.',
    },
    {
      page: 'detail',
      name: 'allocation',
      title: 'Allocation',
    },
    {
      page: 'ask',
      name: 'allocate-scarce-stock',
      title: 'Allocate scarce stock',
      intro: 'Split what is there before the orders take it all.',
      submit: 'Set it aside',
      done: 'The shares are reserved and the dealers are told.',
      steps: [
        {
          name: 'Stock',
          schema: {
            fields: [
              {
                name: 'articleNumber',
                label: 'Article number',
                type: 'text',
                required: true,
              },
              {
                name: 'unitsSplit',
                label: 'Units to split',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Rule',
          schema: {
            fields: [
              {
                name: 'splitBy',
                label: 'Split by',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Last year’s sales',
                  'Equal shares',
                  'Order date',
                ]),
              },
              {
                name: 'largestSharePer',
                label: 'Largest share per dealer in percent',
                type: 'number',
                min: 1,
                max: 100,
              },
              { name: 'holdUntil', label: 'Hold until', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'allocation-fairness',
      title: 'Allocation fairness',
      intro: 'Shares compared with sales, so nobody is forgotten.',
    },
    {
      page: 'ask',
      name: 'release-unused-stock',
      title: 'Release unused stock',
      intro: 'Shares nobody ordered against go back into the pot.',
      submit: 'Release it',
      done: 'The units are free for other dealers again.',
      steps: [
        {
          name: 'Release',
          schema: {
            fields: [
              {
                name: 'articleNumber',
                label: 'Article number',
                type: 'text',
                required: true,
              },
              {
                name: 'olderThanMany',
                label: 'Older than how many days',
                type: 'number',
                required: true,
                min: 1,
                max: 180,
              },
            ],
          },
        },
        {
          name: 'Next step',
          schema: {
            fields: [
              {
                name: 'offer',
                label: 'Offer it to',
                type: 'choice',
                required: true,
                options: toOptions([
                  'The waiting list',
                  'All dealers',
                  'Our own shop',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
