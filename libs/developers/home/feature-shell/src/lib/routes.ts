import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/developers/home/data-access';
import { APP_VIEWS } from '@marketplace/entities/app/ui';

/** Where people who build on the market start. */
export const routes = pagesOf(
  {
    domain: 'developers/home',
    access: 'signed-in',
    store: HomeStore,
    views: APP_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'developer-home',
      title: 'Developer home',
      intro: 'Your apps, your calls and your webhooks, and what failed today.',
    },
  ],
);
