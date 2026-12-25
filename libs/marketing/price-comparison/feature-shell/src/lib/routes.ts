import { pagesOf } from '@marketplace/core/kinds/feature';
import { PriceComparisonStore } from '@marketplace/marketing/price-comparison/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Sending listings to price comparison sites. */
export const routes = pagesOf(
  {
    domain: 'marketing/price-comparison',
    access: 'permission',
    store: PriceComparisonStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-feeds',
      title: 'Product feeds',
      intro: 'The sites that get your listings, and how the last run went.',
    },
    {
      page: 'create',
      name: 'feed-editor',
      title: 'Feed editor',
      intro: 'Where to send listings, and how often.',
      submit: 'Create the feed',
      done: 'The feed is set up. The first run starts tonight.',
    },
    {
      page: 'own-list',
      name: 'feed-errors',
      title: 'Feed errors',
      intro: 'Listings a comparison site turned down, and why.',
      columns: [
        { name: 'listing', label: 'Listing', type: 'text' },
        { name: 'site', label: 'Site', type: 'text' },
        { name: 'problem', label: 'Problem', type: 'text' },
        { name: 'since', label: 'Since', type: 'date' },
      ],
    },
  ],
);
