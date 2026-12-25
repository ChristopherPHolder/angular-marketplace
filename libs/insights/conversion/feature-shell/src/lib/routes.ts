import { DROP_OFF, SALES_FUNNEL } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** How many visitors buy. */
export const routes = pagesOf(
  { domain: 'insights/conversion', access: 'permission' },
  [
    { page: 'report', name: 'sales-funnel', report: SALES_FUNNEL },
    { page: 'report', name: 'drop-off', report: DROP_OFF },
  ],
);
