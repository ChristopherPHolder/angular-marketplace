import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';
import { BOOKING_VIEWS } from '@marketplace/entities/booking/ui';

/** What is free, what is taken, and when. */
export const routes = pagesOf(
  {
    domain: 'rentals/availability-calendar',
    access: 'signed-in',
    store: AvailabilityCalendarStore,
    views: BOOKING_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'reservations-ahead',
      title: 'Reservations ahead',
      intro: 'The coming reservations, soonest first.',
    },
    {
      page: 'detail',
      name: 'reservation',
      title: 'Reservation',
    },
    {
      page: 'create',
      name: 'reserve-an-asset',
      title: 'Reserve an asset',
      intro: 'Hold something for the days you need it.',
      submit: 'Reserve',
      done: 'It is reserved for you.',
      about: 'listing',
    },
    {
      page: 'overview',
      name: 'occupancy',
      title: 'Occupancy',
      intro: 'How full the coming weeks are.',
      notes: [
        {
          heading: 'Gaps of one day',
          text: 'A single free day between two bookings seldom sells. Offer it to the renter before.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'block-dates',
      title: 'Block dates',
      intro: 'Keep an asset off the calendar, for repairs or your own use.',
      submit: 'Block these days',
      done: 'The days are blocked.',
      steps: [
        {
          name: 'Block',
          schema: {
            fields: [
              {
                name: 'whichAsset',
                label: 'Which asset?',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'until', label: 'Until', type: 'date', required: true },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Repair',
                  'Own use',
                  'Inspection',
                  'Other',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
