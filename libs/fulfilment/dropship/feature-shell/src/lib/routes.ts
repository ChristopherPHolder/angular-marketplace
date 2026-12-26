import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DropshipStore } from '@marketplace/fulfilment/dropship/data-access';

/** Goods the supplier sends straight to the buyer. */
export const routes = pagesOf(
  { domain: 'fulfilment/dropship', access: 'permission', store: DropshipStore },
  [
    {
      page: 'list',
      name: 'direct-shipments',
      title: 'Direct shipments',
      intro: 'Orders sent on to suppliers.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'detail',
      name: 'direct-shipment',
      title: 'Direct shipment',
      views: ORDER_VIEWS,
      one: 'order',
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'send-an-order-to-a-supplier',
      title: 'Send an order to a supplier',
      intro: 'Pass an order on, with the day it must leave.',
      submit: 'Send it',
      done: 'The supplier has the order.',
      about: 'order',
      steps: [
        {
          name: 'Order',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'supplierName',
                label: 'Supplier name',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'shipNoLater',
                label: 'Ship no later than',
                type: 'date',
                required: true,
              },
              {
                name: 'plainPackaging',
                label: 'Plain packaging',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'supplier-speed',
      title: 'Supplier speed',
      intro: 'Days from our order to their parcel.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'chase-a-shipment',
      title: 'Chase a shipment',
      intro: 'Ask where it is before the customer does.',
      submit: 'Send the reminder',
      done: 'The supplier is reminded.',
      about: 'order',
      steps: [
        {
          name: 'Chase',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'urgent',
                label: 'How urgent',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Polite reminder',
                  'Urgent',
                  'Cancel if no answer',
                ]),
              },
              { name: 'message', label: 'Message', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
