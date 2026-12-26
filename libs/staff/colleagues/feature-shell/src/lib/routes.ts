import { pagesOf } from '@marketplace/core/kinds/feature';
import { ColleaguesStore } from '@marketplace/staff/colleagues/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** The people you work with. */
export const routes = pagesOf(
  {
    domain: 'staff/colleagues',
    access: 'permission',
    store: ColleaguesStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'colleagues',
      title: 'Colleagues',
      intro: 'Everyone who works here.',
      always: { role: 'staff' },
    },
    {
      page: 'detail',
      name: 'colleague',
      title: 'Colleague',
    },
  ],
);
