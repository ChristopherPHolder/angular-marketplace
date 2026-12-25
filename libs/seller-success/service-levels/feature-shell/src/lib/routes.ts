import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ServiceLevelsStore } from '@marketplace/seller-success/service-levels/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Shipping and answering on time. */
export const routes = pagesOf(
  {
    domain: 'seller-success/service-levels',
    access: 'signed-in',
    store: ServiceLevelsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'late-orders-report',
      title: 'Late orders report',
      intro: 'Orders that missed their ship date.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'detail',
      name: 'order-breach',
      title: 'Order breach',
      views: ORDER_VIEWS,
      one: 'order',
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'explain-a-late-order',
      title: 'Explain a late order',
      intro: 'Tell us why an order was late.',
      submit: 'Send the explanation',
      done: 'Recorded. Good reasons are taken into account.',
      about: 'order',
      steps: [
        {
          name: 'Why',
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
                  'Stock error',
                  'Carrier delay',
                  'Holiday',
                  'Illness',
                  'Other',
                ]),
              },
              {
                name: 'happened',
                label: 'What happened?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'service-levels',
      title: 'Service levels',
      intro: 'On-time shipping, response time and cancellations.',
      notes: [
        {
          heading: 'Promise what you keep',
          text: 'A longer handling time beats a broken promise.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'set-handling-times',
      title: 'Set handling times',
      intro: 'How long you need before sending.',
      submit: 'Save times',
      done: 'Saved. Buyers see the new promise.',
      steps: [
        {
          name: 'Times',
          schema: {
            fields: [
              {
                name: 'handlingDays',
                label: 'Handling days',
                type: 'number',
                required: true,
                min: 0,
                max: 30,
              },
              {
                name: 'cutOffTime',
                label: 'Cut-off time',
                type: 'time',
                required: true,
              },
              {
                name: 'shipSaturdays',
                label: 'Ship on Saturdays',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
