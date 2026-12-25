import { MARKET_SALES } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** What is sold on a market. */
export const routes = pagesOf(
  { domain: 'analytics/sales', access: 'permission', isAlwaysOn: true },
  [{ page: 'report', name: 'market-sales', report: MARKET_SALES }],
);
