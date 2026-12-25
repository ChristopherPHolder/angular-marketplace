import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BackordersStore } from '@marketplace/fulfilment/backorders/data-access';
import { PURCHASE_ORDER_VIEWS } from '@marketplace/entities/purchase-order/ui';

/** Sold, but still on the way to us. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/backorders',
    access: 'permission',
    store: BackordersStore,
    views: PURCHASE_ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'backorders',
      title: 'Backorders',
      intro: 'Orders waiting for goods to arrive.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'detail',
      name: 'backorder',
      title: 'Backorder',
      views: ORDER_VIEWS,
      one: 'order',
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'offer-a-substitute',
      title: 'Offer a substitute',
      intro: 'Something similar today beats the right thing next month.',
      submit: 'Offer it',
      done: 'The customer is asked to choose.',
      about: 'order',
      steps: [
        {
          name: 'Substitute',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'itemOffered',
                label: 'Item offered',
                type: 'text',
                required: true,
              },
              {
                name: 'priceDifference',
                label: 'Price difference',
                type: 'number',
                min: -10000,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'wordsCustomer',
                label: 'Words to the customer',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'backorder-ageing',
      title: 'Backorder ageing',
      intro: 'How long customers have been waiting.',
    },
    {
      page: 'ask',
      name: 'move-a-promise-date',
      title: 'Move a promise date',
      intro: 'Better to say it early than to miss it.',
      submit: 'Move the date',
      done: 'The customer is told the new day.',
      about: 'order',
      steps: [
        {
          name: 'Date',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'newDeliveryDay',
                label: 'New delivery day',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Supplier late',
                  'Damaged on arrival',
                  'Recount',
                  'Transport delay',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
