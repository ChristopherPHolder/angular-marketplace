import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SwapsStore } from '@marketplace/staff/swaps/data-access';
import { SHIFT_VIEWS } from '@marketplace/entities/shift/ui';

/** Trading shifts with each other. */
export const routes = pagesOf(
  {
    domain: 'staff/swaps',
    access: 'permission',
    store: SwapsStore,
    views: SHIFT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'shifts-to-swap',
      title: 'Shifts to swap',
      intro: 'Shifts colleagues would like to hand over.',
      always: { status: 'offered' },
    },
    {
      page: 'ask',
      name: 'offer-a-shift',
      title: 'Offer a shift',
      intro: 'Pick the shift and say what you would like instead.',
      submit: 'Offer it',
      done: 'Your team is asked. It stays yours until somebody takes it.',
      about: 'user',
      steps: [
        {
          name: 'Shift',
          schema: {
            fields: [
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'starting',
                label: 'Starting at',
                type: 'time',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Wish',
          schema: {
            fields: [
              {
                name: 'answerReturn',
                label: 'In return',
                type: 'choice',
                options: toOptions(['Another shift', 'A day off', 'Nothing']),
              },
              {
                name: 'wordTeam',
                label: 'A word to your team',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
