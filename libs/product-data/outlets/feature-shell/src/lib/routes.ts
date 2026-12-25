import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OutletsStore } from '@marketplace/product-data/outlets/data-access';

/** Where product data goes. */
export const routes = pagesOf(
  { domain: 'product-data/outlets', access: 'permission', store: OutletsStore },
  [
    {
      page: 'own-list',
      name: 'where-items-appear',
      title: 'Where items appear',
      intro: 'Shops and feeds that receive your items.',
      columns: [
        { name: 'place', label: 'Place', type: 'text' },
        { name: 'items', label: 'Items', type: 'number' },
        { name: 'errors', label: 'Errors', type: 'number' },
        { name: 'lastSent', label: 'Last sent', type: 'date' },
        { name: 'on', label: 'On', type: 'yes' },
      ],
    },
    {
      page: 'settings',
      name: 'outlet-rules',
      title: 'Outlet rules',
      intro: 'Rules keep unfinished items out of the shop.',
      submit: 'Save the rules',
      done: 'Saved. The next update follows them.',
      steps: [
        {
          name: 'Quality',
          schema: {
            fields: [
              {
                name: 'smallestCompletenessPercent',
                label: 'Smallest completeness in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 100,
              },
              {
                name: 'onlyPicture',
                label: 'Only with a picture',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Timing',
          schema: {
            fields: [
              {
                name: 'often',
                label: 'How often?',
                type: 'choice',
                required: true,
                options: toOptions(['Every hour', 'Every night', 'By hand']),
              },
            ],
          },
        },
      ],
    },
  ],
);
