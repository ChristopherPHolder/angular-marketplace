import { MARKET_HEALTH } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** Whether a market is well. */
export const routes = pagesOf(
  { domain: 'analytics/health', access: 'permission', isAlwaysOn: true },
  [{ page: 'report', name: 'market-health', report: MARKET_HEALTH }],
);
