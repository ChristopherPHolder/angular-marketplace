import { ACQUISITION, ACQUISITION_CHANNEL } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** Where people come from. */
export const routes = pagesOf(
  { domain: 'analytics/acquisition', access: 'permission', isAlwaysOn: true },
  [
    { page: 'report', name: 'acquisition', report: ACQUISITION },
    {
      page: 'report',
      name: 'acquisition-channel',
      report: ACQUISITION_CHANNEL,
      needsId: true,
    },
  ],
);
