import { SEASON_VIEWS } from '@marketplace/entities/season/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CollectionsPlanningStore } from '@marketplace/merchandising/collections-planning/data-access';
import { COLLECTION_VIEWS } from '@marketplace/entities/collection/ui';

/** What goes live together, and when. */
export const routes = pagesOf(
  {
    domain: 'merchandising/collections-planning',
    access: 'permission',
    store: CollectionsPlanningStore,
    views: COLLECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'planned-collections',
      title: 'Planned collections',
      intro: 'Collections being put together for later.',
      always: { status: 'draft' },
    },
    {
      page: 'detail',
      name: 'planned-collection',
      title: 'Planned collection',
    },
    {
      page: 'create',
      name: 'plan-a-collection',
      title: 'Plan a collection',
      intro: 'Start a collection early, while there is still time to fill it.',
      submit: 'Plan it',
      done: 'The collection is in the calendar.',
    },
    {
      page: 'overview',
      name: 'seasonal-calendar',
      title: 'Seasonal calendar',
      intro: 'The seasons ahead, and what has to be ready for each.',
      views: SEASON_VIEWS,
      all: 'seasons',
    },
    {
      page: 'ask',
      name: 'fill-a-collection-by-rules',
      title: 'Fill a collection by rules',
      intro: 'Let conditions choose the listings, instead of picking each one.',
      submit: 'Fill it',
      done: 'Matching listings are being added.',
      steps: [
        {
          name: 'Collection',
          schema: {
            fields: [
              {
                name: 'collectionName',
                label: 'Collection name',
                type: 'text',
                required: true,
              },
              {
                name: 'mostMany',
                label: 'At most how many',
                type: 'number',
                min: 1,
                max: 500,
              },
            ],
          },
        },
        {
          name: 'Conditions',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'lowestPrice',
                label: 'Lowest price',
                type: 'number',
                min: 0,
                max: 100000,
              },
              {
                name: 'highestPrice',
                label: 'Highest price',
                type: 'number',
                min: 0,
                max: 100000,
              },
              { name: 'onlyStock', label: 'Only in stock', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
