import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BoostsStore } from '@marketplace/advertising/boosts/data-access';

/** A push for one listing. */
export const routes = pagesOf(
  { domain: 'advertising/boosts', access: 'permission', store: BoostsStore },
  [
    {
      page: 'ask',
      name: 'boost-a-listing',
      title: 'Boost a listing',
      intro: 'Moves your listing to the top of matching searches.',
      submit: 'Boost it',
      done: 'It moves up within the hour.',
      about: 'listing',
      steps: [
        {
          name: 'How',
          schema: {
            fields: [
              {
                name: 'manyDays',
                label: 'For how many days',
                type: 'number',
                required: true,
                min: 1,
                max: 30,
              },
              {
                name: 'spendPerDay',
                label: 'Spend per day',
                type: 'number',
                required: true,
                min: 1,
                max: 500,
              },
            ],
          },
        },
        {
          name: 'Where',
          schema: {
            fields: [
              {
                name: 'where',
                label: 'Where',
                type: 'choice',
                required: true,
                options: toOptions(['Search', 'Similar listings', 'Both']),
              },
              {
                name: 'stopWhenSold',
                label: 'Stop when it is sold',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
