import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DeliverySchedulesStore } from '@marketplace/recurring/delivery-schedules/data-access';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';

/** When subscribed goods are sent. */
export const routes = pagesOf(
  {
    domain: 'recurring/delivery-schedules',
    access: 'permission',
    store: DeliverySchedulesStore,
    views: SUBSCRIPTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'delivery-schedules',
      title: 'Delivery schedules',
      intro: 'Who gets what, and how often.',
    },
    {
      page: 'detail',
      name: 'delivery-schedule',
      title: 'Delivery schedule',
      views: SHIPMENT_VIEWS,
      one: 'shipment',
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'change-a-schedule',
      title: 'Change a schedule',
      intro: 'Change the frequency or day.',
      submit: 'Save the schedule',
      done: 'The next delivery follows the new plan.',
      steps: [
        {
          name: 'Schedule',
          schema: {
            fields: [
              {
                name: 'subscriptionReference',
                label: 'Subscription reference',
                type: 'text',
                required: true,
              },
              {
                name: 'every',
                label: 'Every',
                type: 'choice',
                required: true,
                options: toOptions(['Week', 'Two weeks', 'Month', 'Quarter']),
              },
              {
                name: 'deliveryDay',
                label: 'Delivery day',
                type: 'choice',
                options: toOptions(['Monday', 'Wednesday', 'Friday']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'upcoming-volume',
      title: 'Upcoming volume',
      intro: 'What must be packed in the coming weeks.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
      notes: [
        {
          heading: 'Plan packing',
          text: 'Holidays move peaks a week earlier.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'skip-a-delivery',
      title: 'Skip a delivery',
      intro: 'Going away? Miss one delivery and carry on.',
      submit: 'Skip it',
      done: 'Skipped. You will not be charged for it.',
      steps: [
        {
          name: 'Skip',
          schema: {
            fields: [
              {
                name: 'subscriptionReference',
                label: 'Subscription reference',
                type: 'text',
                required: true,
              },
              {
                name: 'deliveryDate',
                label: 'Delivery date',
                type: 'date',
                required: true,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                options: toOptions(['Travelling', 'Too much', 'Other']),
              },
            ],
          },
        },
      ],
    },
  ],
);
