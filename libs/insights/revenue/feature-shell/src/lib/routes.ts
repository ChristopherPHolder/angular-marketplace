import { REVENUE, REVENUE_BY_LISTING } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** What comes in. */
export const routes = pagesOf(
  { domain: 'insights/revenue', access: 'permission' },
  [
    { page: 'report', name: 'revenue', report: REVENUE },
    { page: 'report', name: 'revenue-by-listing', report: REVENUE_BY_LISTING },
  ],
);
