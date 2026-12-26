import { SEARCHES_WITHOUT_RESULTS, SEARCH_QUALITY } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SearchQualityStore } from '@marketplace/analytics/search-quality/data-access';

/** Whether people find things. */
export const routes = pagesOf(
  {
    domain: 'analytics/search-quality',
    access: 'permission',
    isAlwaysOn: true,
    store: SearchQualityStore,
  },
  [
    { page: 'report', name: 'search-quality', report: SEARCH_QUALITY },
    {
      page: 'report',
      name: 'searches-without-results',
      report: SEARCHES_WITHOUT_RESULTS,
    },
  ],
);
