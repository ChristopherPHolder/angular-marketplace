import { pagesOf } from '@marketplace/core/kinds/feature';
import { SearchTermsStore } from '@marketplace/insights/search-terms/data-access';
import { SEARCH_TERMS } from './reports';

/** What people typed before they came. */
export const routes = pagesOf(
  {
    domain: 'insights/search-terms',
    access: 'permission',
    store: SearchTermsStore,
  },
  [{ page: 'report', name: 'search-terms', report: SEARCH_TERMS }],
);
