import { pagesOf } from '@marketplace/core/kinds/feature';
import { AppReviewStore } from '@marketplace/developers/app-review/data-access';
import { APP_VIEWS } from '@marketplace/entities/app/ui';

/** Looking at apps before anybody gets them. */
export const routes = pagesOf(
  {
    domain: 'developers/app-review',
    access: 'permission',
    store: AppReviewStore,
    views: APP_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'apps-to-review',
      title: 'Apps to review',
      intro: 'Apps that wait, the oldest first.',
    },
    {
      page: 'detail',
      name: 'app-review',
      title: 'App review',
    },
  ],
);
