import { DEMAND_FORECAST } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** What people will want next. */
export const routes = pagesOf(
  { domain: 'insights/forecasts', access: 'permission' },
  [{ page: 'report', name: 'demand-forecast', report: DEMAND_FORECAST }],
);
