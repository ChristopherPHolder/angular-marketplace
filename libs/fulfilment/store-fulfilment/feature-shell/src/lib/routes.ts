import { toOptions } from '@marketplace/core/forms/util';
import { STORE_VIEWS } from '@marketplace/entities/store/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { StoreFulfilmentStore } from '@marketplace/fulfilment/store-fulfilment/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Shops that pick and hand over orders. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/store-fulfilment',
    access: 'permission',
    store: StoreFulfilmentStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'store-orders',
      title: 'Store orders',
      intro: 'What a shop has to pick today.',
      always: { deliveryMode: 'pickup' },
    },
    {
      page: 'detail',
      name: 'store-order',
      title: 'Store order',
    },
    {
      page: 'ask',
      name: 'reject-a-store-order',
      title: 'Reject a store order',
      intro: 'Say quickly when the shelf is empty.',
      submit: 'Reject it',
      done: 'The order goes to another place.',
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
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Out of stock',
                  'Damaged',
                  'Closed today',
                  'Cannot find it',
                ]),
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [{ name: 'saw', label: 'What you saw', type: 'long-text' }],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'store-performance',
      title: 'Store performance',
      intro: 'Pick times, rejections and handovers per shop.',
      views: STORE_VIEWS,
      all: 'stores',
    },
    {
      page: 'ask',
      name: 'hand-over-to-a-courier',
      title: 'Hand over to a courier',
      intro: 'Record who took the parcel and when.',
      submit: 'Confirm handover',
      done: 'The parcel is on its way.',
      about: 'order',
      steps: [
        {
          name: 'Handover',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'courierName',
                label: 'Courier name',
                type: 'text',
                required: true,
              },
              {
                name: 'parcelsHandedOver',
                label: 'Parcels handed over',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
            ],
          },
        },
      ],
    },
  ],
);
