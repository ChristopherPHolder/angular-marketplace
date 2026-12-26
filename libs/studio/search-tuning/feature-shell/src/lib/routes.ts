import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SearchTuningStore } from '@marketplace/studio/search-tuning/data-access';

/** What comes first. */
export const routes = pagesOf(
  {
    domain: 'studio/search-tuning',
    access: 'permission',
    isAlwaysOn: true,
    store: SearchTuningStore,
  },
  [
    {
      page: 'settings',
      name: 'ranking',
      title: 'Ranking',
      intro: 'How much each of these counts.',
      submit: 'Save the order',
      done: 'Saved as a change. Have a look at the preview.',
      steps: [
        {
          name: 'Weight',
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
            ],
          },
        },
        {
          name: 'Push',
          schema: {
            fields: [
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
      ],
    },
    {
      page: 'own-list',
      name: 'synonyms',
      title: 'Synonyms',
      intro: 'Words that mean the same.',
      columns: [
        { name: 'word', label: 'Word', type: 'text' },
        { name: 'alsoFinds', label: 'Also finds', type: 'text' },
        { name: 'bothWays', label: 'Both ways', type: 'yes' },
      ],
    },
  ],
);
