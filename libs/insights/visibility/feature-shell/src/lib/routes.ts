import { LISTING_VISIBILITY, VISIBILITY } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** How often listings are seen. */
export const routes = pagesOf(
  { domain: 'insights/visibility', access: 'permission' },
  [
    { page: 'report', name: 'visibility', report: VISIBILITY },
    {
      page: 'report',
      name: 'listing-visibility',
      report: LISTING_VISIBILITY,
      needsId: true,
    },
  ],
);
