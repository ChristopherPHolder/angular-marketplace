import { pagesOf } from '@marketplace/core/kinds/feature';
import { RatePlansStore } from '@marketplace/rentals/rate-plans/data-access';
import { RATE_CARD_VIEWS } from '@marketplace/entities/rate-card/ui';

/** What a day, a week and a month cost. */
export const routes = pagesOf(
  {
    domain: 'rentals/rate-plans',
    access: 'signed-in',
    store: RatePlansStore,
    views: RATE_CARD_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rental-rates',
      title: 'Rental rates',
      intro: 'Every rate, and which assets it applies to.',
    },
    {
      page: 'detail',
      name: 'rental-rate',
      title: 'Rental rate',
    },
    {
      page: 'create',
      name: 'create-a-rental-rate',
      title: 'Create a rental rate',
      intro: 'Set the price for a day, and what longer costs less.',
      submit: 'Create the rate',
      done: 'The rate is ready to use.',
    },
    {
      page: 'overview',
      name: 'rate-performance',
      title: 'Rate performance',
      intro: 'Which rates bring bookings, and which scare people away.',
      notes: [
        {
          heading: 'Compare fairly',
          text: 'Look at the same season a year ago. Summer and winter rarely behave alike.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'add-seasonal-prices',
      title: 'Add seasonal prices',
      intro:
        'Charge differently in the weeks when everybody wants the same thing.',
      submit: 'Add the season',
      done: 'The season is noted. It counts for new bookings.',
      steps: [
        {
          name: 'Season',
          schema: {
            fields: [
              {
                name: 'nameSeason',
                label: 'Name of the season',
                type: 'text',
                required: true,
              },
              {
                name: 'firstDay',
                label: 'First day',
                type: 'date',
                required: true,
              },
              {
                name: 'lastDay',
                label: 'Last day',
                type: 'date',
                required: true,
              },
              {
                name: 'changePercent',
                label: 'Change in percent',
                type: 'number',
                required: true,
                min: -50,
                max: 200,
              },
            ],
          },
        },
      ],
    },
  ],
);
