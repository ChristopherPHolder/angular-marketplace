import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Ranking” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Ranking',
    schema: {
      fields: [
        {
          name: 'wordsThatMatch',
          label: 'Words that match',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'newListings',
          label: 'New listings',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'ratingSeller',
          label: 'Rating of the seller',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'distance',
          label: 'Distance',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'alwaysFirst',
          label: 'Always first',
          type: 'choice',
          options: toOptions(['Nothing', 'Boosted', 'Verified sellers']),
        },
        {
          name: 'hideWithoutPictures',
          label: 'Hide without pictures',
          type: 'yes-no',
        },
      ],
    },
  },
];
