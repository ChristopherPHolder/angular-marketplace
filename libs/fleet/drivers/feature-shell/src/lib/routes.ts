import { pagesOf } from '@marketplace/core/kinds/feature';
import { DriversStore } from '@marketplace/fleet/drivers/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** People who drive for you. */
export const routes = pagesOf(
  {
    domain: 'fleet/drivers',
    access: 'permission',
    store: DriversStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'drivers',
      title: 'Drivers',
      intro: 'Who drives, and who is on the road now.',
      always: { role: 'staff' },
    },
    {
      page: 'detail',
      name: 'driver',
      title: 'Driver',
    },
  ],
);
