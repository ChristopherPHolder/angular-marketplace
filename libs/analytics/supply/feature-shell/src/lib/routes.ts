import { SUPPLY_AND_DEMAND } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** Whether there is enough of everything. */
export const routes = pagesOf(
  { domain: 'analytics/supply', access: 'permission', isAlwaysOn: true },
  [{ page: 'report', name: 'supply-and-demand', report: SUPPLY_AND_DEMAND }],
);
