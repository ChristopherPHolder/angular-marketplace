import { COMPARE_WITH_SIMILAR_SELLERS, PRICE_POSITION } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** How a seller compares. */
export const routes = pagesOf(
  { domain: 'insights/benchmarks', access: 'permission' },
  [
    {
      page: 'report',
      name: 'compare-with-similar-sellers',
      report: COMPARE_WITH_SIMILAR_SELLERS,
    },
    { page: 'report', name: 'price-position', report: PRICE_POSITION },
  ],
);
