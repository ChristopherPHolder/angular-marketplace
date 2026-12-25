import { pagesOf } from '@marketplace/core/kinds/feature';
import { BlanketOrdersStore } from '@marketplace/procurement/blanket-orders/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Agreed quantities that are called off over time. */
export const routes = pagesOf(
  {
    domain: 'procurement/blanket-orders',
    access: 'signed-in',
    store: BlanketOrdersStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'blanket-orders',
      title: 'Blanket orders',
      intro: 'Standing agreements, how much is used and how long they run.',
    },
    {
      page: 'detail',
      name: 'blanket-order',
      title: 'Blanket order',
    },
    {
      page: 'ask',
      name: 'set-up-a-blanket-order',
      title: 'Set up a blanket order',
      intro: 'Agree the total once and take it in parts.',
      submit: 'Set it up',
      done: 'The blanket order is ready for calls.',
      about: 'order',
      steps: [
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'ordered',
                label: 'What is ordered',
                type: 'text',
                required: true,
              },
              {
                name: 'totalQuantity',
                label: 'Total quantity',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'agreedUnitPrice',
                label: 'Agreed unit price',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
        {
          name: 'Period',
          schema: {
            fields: [
              { name: 'starts', label: 'Starts', type: 'date', required: true },
              { name: 'ends', label: 'Ends', type: 'date', required: true },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'blanket-consumption',
      title: 'Blanket consumption',
      intro: 'How fast each agreement is used up.',
      notes: [
        {
          heading: 'Watch the pace',
          text: 'If usage runs ahead of time, renew before the quantity is gone.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'call-off-a-quantity',
      title: 'Call off a quantity',
      intro: 'Take a part of what was agreed.',
      submit: 'Call it off',
      done: 'The call is sent to the supplier.',
      about: 'order',
      steps: [
        {
          name: 'Call',
          schema: {
            fields: [
              {
                name: 'blanketOrderNumber',
                label: 'Blanket order number',
                type: 'text',
                required: true,
              },
              {
                name: 'quantity',
                label: 'Quantity',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              {
                name: 'deliverBy',
                label: 'Deliver by',
                type: 'date',
                required: true,
              },
              { name: 'deliveryPoint', label: 'Delivery point', type: 'text' },
            ],
          },
        },
      ],
    },
  ],
);
