import { pagesOf } from '@marketplace/core/kinds/feature';
import { SourcesStore } from '@marketplace/studio/sources/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Where a market gets its things from. */
export const routes = pagesOf(
  {
    domain: 'studio/sources',
    access: 'permission',
    isAlwaysOn: true,
    store: SourcesStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'connected-sources',
      title: 'Connected sources',
      intro: 'Where listings, orders and prices come from.',
    },
    {
      page: 'create',
      name: 'connect-a-source',
      title: 'Connect a source',
      intro: 'We test it before anything appears on your market.',
      submit: 'Connect it',
      done: 'Connected. We look around first, without changing anything.',
    },
    {
      page: 'detail',
      name: 'source-choice',
      title: 'Source choice',
    },
    {
      page: 'settings',
      name: 'field-matching',
      title: 'Field matching',
      intro: 'What their fields are called here.',
      submit: 'Save the matching',
      done: 'Saved. We use it from the next run.',
      steps: [
        {
          name: 'Listing',
          schema: {
            fields: [
              {
                name: 'titleComesFrom',
                label: 'Title comes from',
                type: 'text',
                required: true,
              },
              {
                name: 'priceComesFrom',
                label: 'Price comes from',
                type: 'text',
                required: true,
              },
              {
                name: 'picturesComeFrom',
                label: 'Pictures come from',
                type: 'text',
              },
              {
                name: 'categoryComesFrom',
                label: 'Category comes from',
                type: 'text',
              },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              {
                name: 'leaveOutWithout',
                label: 'Leave out without a price',
                type: 'yes-no',
              },
              {
                name: 'turnCapitalsInto',
                label: 'Turn capitals into normal words',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
