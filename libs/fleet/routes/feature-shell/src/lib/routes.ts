import { pagesOf } from '@marketplace/core/kinds/feature';
import { RoutesStore } from '@marketplace/fleet/routes/data-access';
import { ROUTE_VIEWS } from '@marketplace/entities/route/ui';

/** Planning who drives where. */
export const routes = pagesOf(
  {
    domain: 'fleet/routes',
    access: 'permission',
    store: RoutesStore,
    views: ROUTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'routes',
      title: 'Routes',
      intro: 'Every round, with its driver, vehicle and stops.',
    },
    {
      page: 'detail',
      name: 'route',
      title: 'Route',
    },
    {
      page: 'create',
      name: 'plan-a-route',
      title: 'Plan a route',
      intro: 'A short name helps everybody find it.',
      submit: 'Plan the round',
      done: 'Planned. The driver sees it on their phone.',
    },
  ],
);
