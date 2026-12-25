import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/fleet/today/data-access';
import { ROUTE_VIEWS } from '@marketplace/entities/route/ui';

/** Deliveries of the day. */
export const routes = pagesOf(
  {
    domain: 'fleet/today',
    access: 'permission',
    store: TodayStore,
    views: ROUTE_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'deliveries-today',
      title: 'Deliveries today',
      intro:
        'Which rounds are out, which are late, and what is still in the yard.',
    },
  ],
);
