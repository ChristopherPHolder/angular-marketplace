import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/field-service/home/data-access';
import { BOOKING_VIEWS } from '@marketplace/entities/booking/ui';

/** Visits to customers, from request to done. */
export const routes = pagesOf(
  {
    domain: 'field-service/home',
    access: 'signed-in',
    store: HomeStore,
    views: BOOKING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'service-visits',
      title: 'Service visits',
      intro: 'Visits coming up and past.',
    },
    {
      page: 'detail',
      name: 'service-visit',
      title: 'Service visit',
    },
    {
      page: 'create',
      name: 'request-a-visit',
      title: 'Request a visit',
      intro: 'Say what needs doing and when suits you.',
      submit: 'Request it',
      done: 'We confirm a time shortly.',
      about: 'listing',
    },
    {
      page: 'overview',
      name: 'visits-overview',
      title: 'Visits overview',
      intro: 'Today’s and this week’s visits.',
      notes: [
        {
          heading: 'Confirm the day before',
          text: 'A short message saves many empty trips.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'reschedule-visits',
      title: 'Reschedule visits',
      intro: 'Move visits when somebody is ill or a van breaks down.',
      submit: 'Move the visits',
      done: 'The new times are sent out.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'visitNumbers',
                label: 'Visit numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'newDay',
                label: 'New day',
                type: 'date',
                required: true,
              },
              {
                name: 'tellCustomers',
                label: 'Tell the customers',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
