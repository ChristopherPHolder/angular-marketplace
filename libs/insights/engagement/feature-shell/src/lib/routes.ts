import { ENGAGEMENT } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** What people do on a listing. */
export const routes = pagesOf(
  { domain: 'insights/engagement', access: 'permission' },
  [{ page: 'report', name: 'engagement', report: ENGAGEMENT }],
);
