import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LaunchControlStore } from '@marketplace/merchandising/launch-control/data-access';
import { RELEASE_VIEWS } from '@marketplace/entities/release/ui';

/** Sales that open at an exact minute. */
export const routes = pagesOf(
  {
    domain: 'merchandising/launch-control',
    access: 'permission',
    store: LaunchControlStore,
    views: RELEASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'timed-launches',
      title: 'Timed launches',
      intro: 'What opens when, and whether it is ready.',
    },
    {
      page: 'detail',
      name: 'timed-launch',
      title: 'Timed launch',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'ask',
      name: 'schedule-a-launch',
      title: 'Schedule a launch',
      intro: 'Pick the minute, and what goes on sale then.',
      submit: 'Schedule it',
      done: 'The launch is on the calendar.',
      about: 'listing',
      steps: [
        {
          name: 'Launch',
          schema: {
            fields: [
              {
                name: 'nameLaunch',
                label: 'Name of the launch',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'timeDay',
                label: 'Time of day',
                type: 'text',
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
                name: 'listingNumbers',
                label: 'Listing numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'limitPerShopper',
                label: 'Limit per shopper',
                type: 'number',
                min: 1,
                max: 20,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'launch-readiness',
      title: 'Launch readiness',
      intro: 'Stock, pictures and prices still missing before the doors open.',
      views: LISTING_VIEWS,
      all: 'listings',
    },
    {
      page: 'settings',
      name: 'set-a-queue-for-demand',
      title: 'Set a queue for demand',
      intro: 'Let shoppers in step by step when many arrive at once.',
      submit: 'Save the queue',
      done: 'The queue is set.',
      steps: [
        {
          name: 'Queue',
          schema: {
            fields: [
              {
                name: 'shoppersLetEach',
                label: 'Shoppers let in each minute',
                type: 'number',
                required: true,
                min: 10,
                max: 100000,
              },
              {
                name: 'waitingRoomMessage',
                label: 'Waiting room message',
                type: 'long-text',
              },
            ],
          },
        },
        {
          name: 'Fairness',
          schema: {
            fields: [
              {
                name: 'randomOrderEarly',
                label: 'Random order for early arrivals',
                type: 'yes-no',
              },
              {
                name: 'holdPlaceMany',
                label: 'Hold a place for how many minutes',
                type: 'number',
                min: 1,
                max: 60,
              },
            ],
          },
        },
      ],
    },
  ],
);
