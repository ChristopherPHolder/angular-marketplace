import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SeatingStore } from '@marketplace/product/seating/data-access';

/** Choosing where to sit. */
export const routes = pagesOf(
  { domain: 'product/seating', store: SeatingStore, isOnShow: true },
  [
    {
      page: 'ask',
      name: 'choose-your-places',
      title: 'Choose your places',
      intro: 'Say how many and where, and we find places next to each other.',
      submit: 'Keep these places',
      done: 'They are kept for ten minutes.',
      about: 'listing',
      steps: [
        {
          name: 'Places',
          schema: {
            fields: [
              {
                name: 'manyPlaces',
                label: 'How many places?',
                type: 'number',
                required: true,
                min: 1,
                max: 12,
              },
              {
                name: 'whichPartRoom',
                label: 'Which part of the room?',
                type: 'choice',
                options: toOptions(['Front', 'Middle', 'Back', 'Balcony']),
              },
            ],
          },
        },
        {
          name: 'Needs',
          schema: {
            fields: [
              {
                name: 'stepFreeAccess',
                label: 'Step-free access',
                type: 'yes-no',
              },
              {
                name: 'nextEachOther',
                label: 'Next to each other',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
