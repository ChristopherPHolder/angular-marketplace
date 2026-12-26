import { SYNC_RUN_VIEWS } from '@marketplace/entities/sync-run/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FeedsStore } from '@marketplace/catalog-ops/feeds/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Automatic product data from suppliers. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/feeds',
    access: 'permission',
    store: FeedsStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-feeds',
      title: 'Product feeds',
      intro: 'Connected feeds and their last run.',
    },
    {
      page: 'detail',
      name: 'product-feed',
      title: 'Product feed',
      views: SYNC_RUN_VIEWS,
      one: 'syncRun',
      all: 'syncRuns',
    },
    {
      page: 'create',
      name: 'add-a-product-feed',
      title: 'Add a product feed',
      intro: 'Point us at data that updates itself.',
      submit: 'Add the feed',
      done: 'The feed is added and will run on schedule.',
    },
    {
      page: 'overview',
      name: 'feed-freshness',
      title: 'Feed freshness',
      intro: 'Which feeds are late.',
      views: SYNC_RUN_VIEWS,
      all: 'syncRuns',
      notes: [
        {
          heading: 'Stale data',
          text: 'Old stock figures sell things you do not have.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'map-feed-fields',
      title: 'Map feed fields',
      intro: 'Match the feed’s names to product fields.',
      submit: 'Save mapping',
      done: 'Saved. The next run uses it.',
      steps: [
        {
          name: 'Fields',
          schema: {
            fields: [
              {
                name: 'nameField',
                label: 'Name field',
                type: 'text',
                required: true,
              },
              {
                name: 'priceField',
                label: 'Price field',
                type: 'text',
                required: true,
              },
              {
                name: 'stockField',
                label: 'Stock field',
                type: 'text',
                required: true,
              },
              {
                name: 'identifierField',
                label: 'Identifier field',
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
                name: 'skipRowsWithout',
                label: 'Skip rows without a price',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
