import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SavedSearchesStore } from '@marketplace/search/saved-searches/data-access';
import { NOTIFICATION_VIEWS } from '@marketplace/entities/notification/ui';

/** Searches that go on by themselves. */
export const routes = pagesOf(
  {
    domain: 'search/saved-searches',
    access: 'signed-in',
    store: SavedSearchesStore,
    views: NOTIFICATION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'saved-searches',
      title: 'Saved searches',
      intro: 'We tell you when something new fits.',
    },
    {
      page: 'settings',
      name: 'search-alert',
      title: 'Search alert',
      intro: 'Choose how soon you want to hear about new matches.',
      submit: 'Keep the alert',
      done: 'We let you know.',
      steps: [
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'often',
                label: 'How often',
                type: 'choice',
                options: toOptions(['Right away', 'Once a day', 'Once a week']),
              },
              { name: 'quietNight', label: 'Quiet at night', type: 'yes-no' },
            ],
          },
        },
        {
          name: 'How',
          schema: {
            fields: [
              { name: 'byEMail', label: 'By e-mail', type: 'yes-no' },
              { name: 'thisDevice', label: 'On this device', type: 'yes-no' },
              {
                name: 'onlyBelowThis',
                label: 'Only below this price',
                type: 'number',
                min: 1,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
