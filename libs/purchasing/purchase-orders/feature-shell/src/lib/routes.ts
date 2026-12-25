import { pagesOf } from '@marketplace/core/kinds/feature';
import { PurchaseOrdersStore } from '@marketplace/purchasing/purchase-orders/data-access';
import { PURCHASE_ORDER_VIEWS } from '@marketplace/entities/purchase-order/ui';

/** What has been ordered. */
export const routes = pagesOf(
  {
    domain: 'purchasing/purchase-orders',
    access: 'permission',
    store: PurchaseOrdersStore,
    views: PURCHASE_ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'purchase-orders',
      title: 'Purchase orders',
      intro: 'From first draft to received, newest first.',
    },
    {
      page: 'detail',
      name: 'purchase-order',
      title: 'Purchase order',
    },
    {
      page: 'ask',
      name: 'order-goods',
      title: 'Order goods',
      intro: 'Choose the supplier first. Their minimum order applies.',
      submit: 'Send for approval',
      done: 'Sent. You hear as soon as it is approved.',
      steps: [
        {
          name: 'Supplier',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'neededBy',
                label: 'Needed by',
                type: 'date',
                required: true,
              },
            ],
          },
        },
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
                name: 'many',
                label: 'How many',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              {
                name: 'noteApprover',
                label: 'Note to the approver',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
