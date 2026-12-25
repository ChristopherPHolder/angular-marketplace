import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SplitsStore } from '@marketplace/fulfilment/splits/data-access';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';

/** Orders that travel in more than one parcel. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/splits',
    access: 'permission',
    store: SplitsStore,
    views: SHIPMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'split-orders',
      title: 'Split orders',
      intro: 'Orders that need two or more parcels.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'detail',
      name: 'split-plan',
      title: 'Split plan',
    },
    {
      page: 'ask',
      name: 'split-an-order',
      title: 'Split an order',
      intro: 'When one place can’t send it all.',
      submit: 'Split it',
      done: 'Two parcels are planned instead of one.',
      about: 'order',
      steps: [
        {
          name: 'Split',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'linesSecondParcel',
                label: 'Lines for the second parcel',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Cost',
          schema: {
            fields: [
              {
                name: 'customerPaysExtra',
                label: 'Customer pays the extra',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'split-cost',
      title: 'Split cost',
      intro: 'What splitting added in postage and packing.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'merge-parcels',
      title: 'Merge parcels',
      intro: 'Put together what goes to the same door.',
      submit: 'Merge them',
      done: 'They leave as one parcel.',
      about: 'order',
      steps: [
        {
          name: 'Parcels',
          schema: {
            fields: [
              {
                name: 'trackingNumbers',
                label: 'Tracking numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'waitMostDays',
                label: 'Wait at most days',
                type: 'number',
                min: 0,
                max: 7,
              },
            ],
          },
        },
      ],
    },
  ],
);
