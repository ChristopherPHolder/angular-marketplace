import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/rentals/home/data-access';
import { RENTAL_VIEWS } from '@marketplace/entities/rental/ui';

/** Everything that is rented out, from the request to the return. */
export const routes = pagesOf(
  {
    domain: 'rentals/home',
    access: 'signed-in',
    store: HomeStore,
    views: RENTAL_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-rentals',
      title: 'My rentals',
      intro: 'What you have out, what is booked next, and what is back.',
    },
    {
      page: 'detail',
      name: 'rental-record',
      title: 'Rental record',
    },
    {
      page: 'create',
      name: 'start-a-rental',
      title: 'Start a rental',
      intro: 'Say who takes what, and until when.',
      submit: 'Start the rental',
      done: 'The rental is started.',
    },
    {
      page: 'overview',
      name: 'rental-desk',
      title: 'Rental desk',
      intro: 'What goes out today, what comes back, and who is late.',
      notes: [
        {
          heading: 'Before you hand over',
          text: 'Check the deposit and the papers of the renter. Both are on the record.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'extend-a-rental',
      title: 'Extend a rental',
      intro: 'Keep it a little longer, if nobody else has booked it.',
      submit: 'Ask for more time',
      done: 'We check whether it is free and tell you today.',
      steps: [
        {
          name: 'Extension',
          schema: {
            fields: [
              {
                name: 'rentalNumber',
                label: 'Rental number',
                type: 'text',
                required: true,
              },
              {
                name: 'newLastDay',
                label: 'New last day',
                type: 'date',
                required: true,
              },
              {
                name: 'whyNeedLonger',
                label: 'Why you need it longer',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
