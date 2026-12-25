import { SELLER_PERFORMANCE } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** How sellers are doing. */
export const routes = pagesOf(
  {
    domain: 'analytics/seller-performance',
    access: 'permission',
    isAlwaysOn: true,
  },
  [{ page: 'report', name: 'seller-performance', report: SELLER_PERFORMANCE }],
);
