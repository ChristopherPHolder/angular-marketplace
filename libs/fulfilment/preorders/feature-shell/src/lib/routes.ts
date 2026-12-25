import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PreordersStore } from '@marketplace/fulfilment/preorders/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Selling what hasn’t arrived yet. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/preorders',
    access: 'permission',
    store: PreordersStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'preorder-campaigns',
      title: 'Preorder campaigns',
      intro: 'Goods people can order ahead.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'detail',
      name: 'preorder-campaign',
      title: 'Preorder campaign',
    },
    {
      page: 'ask',
      name: 'open-a-preorder',
      title: 'Open a preorder',
      intro: 'Sell ahead, without promising more than will come.',
      submit: 'Open it',
      done: 'Customers can order from the start day.',
      about: 'order',
      steps: [
        {
          name: 'Goods',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'piecesExpected',
                label: 'Pieces expected',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Dates',
          schema: {
            fields: [
              {
                name: 'ordersOpen',
                label: 'Orders open',
                type: 'date',
                required: true,
              },
              {
                name: 'goodsArrive',
                label: 'Goods arrive',
                type: 'date',
                required: true,
              },
              { name: 'takeDeposit', label: 'Take a deposit', type: 'yes-no' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'preorder-demand',
      title: 'Preorder demand',
      intro: 'Orders against expected supply.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'allocate-arriving-stock',
      title: 'Allocate arriving stock',
      intro: 'Decide who is served first when the truck is short.',
      submit: 'Allocate',
      done: 'The arriving pieces are assigned.',
      about: 'order',
      steps: [
        {
          name: 'Arrival',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'piecesArrived',
                label: 'Pieces arrived',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Order',
          schema: {
            fields: [
              {
                name: 'serveFirst',
                label: 'Serve first',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Earliest orders',
                  'Loyalty members',
                  'Largest orders',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
