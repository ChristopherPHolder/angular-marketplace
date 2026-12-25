import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EventsStreamStore } from '@marketplace/integrations/events-stream/data-access';
import { WEBHOOK_VIEWS } from '@marketplace/entities/webhook/ui';

/** Telling other systems when something happens. */
export const routes = pagesOf(
  {
    domain: 'integrations/events-stream',
    access: 'permission',
    store: EventsStreamStore,
    views: WEBHOOK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'event-types',
      title: 'Event types',
      intro: 'The subscriptions and the topics they hear.',
    },
    {
      page: 'detail',
      name: 'event-type',
      title: 'Event type',
    },
    {
      page: 'create',
      name: 'subscribe-to-events',
      title: 'Subscribe to events',
      intro: 'Give an address, and we call it when things happen.',
      submit: 'Subscribe',
      done: 'The subscription is saved. A test event follows.',
    },
    {
      page: 'overview',
      name: 'delivery-lag',
      title: 'Delivery lag',
      intro: 'How long events wait before they arrive.',
    },
    {
      page: 'ask',
      name: 'filter-a-subscription',
      title: 'Filter a subscription',
      intro: 'Less noise for the receiver.',
      submit: 'Apply the filter',
      done: 'Only matching events are sent from now on.',
      steps: [
        {
          name: 'Subscription',
          schema: {
            fields: [
              {
                name: 'subscriptionName',
                label: 'Subscription name',
                type: 'text',
                required: true,
              },
              {
                name: 'onlyEventsAbout',
                label: 'Only events about',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Orders',
                  'Listings',
                  'Payments',
                  'Accounts',
                ]),
              },
            ],
          },
        },
        {
          name: 'Condition',
          schema: {
            fields: [
              {
                name: 'extraCondition',
                label: 'Extra condition',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
