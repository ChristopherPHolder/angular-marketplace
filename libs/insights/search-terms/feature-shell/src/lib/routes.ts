import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SearchTermsStore } from '@marketplace/insights/search-terms/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** What people typed before they came. */
export const routes = pagesOf(
  {
    domain: 'insights/search-terms',
    access: 'permission',
    store: SearchTermsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'search-terms',
      title: 'Search terms',
      intro: 'What people typed before they found you.',
    },
    {
      page: 'detail',
      name: 'search-term',
      title: 'Search term',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
  ],
);
