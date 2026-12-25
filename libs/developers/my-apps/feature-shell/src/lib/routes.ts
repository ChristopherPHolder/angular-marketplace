import { pagesOf } from '@marketplace/core/kinds/feature';
import { MyAppsStore } from '@marketplace/developers/my-apps/data-access';
import { APP_VIEWS } from '@marketplace/entities/app/ui';

/** Apps you built. */
export const routes = pagesOf(
  {
    domain: 'developers/my-apps',
    access: 'signed-in',
    store: MyAppsStore,
    views: APP_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-apps',
      title: 'My apps',
      intro: 'Your apps, how they are rated, and which wait for a look.',
    },
    {
      page: 'detail',
      name: 'app-details',
      title: 'App details',
    },
    {
      page: 'create',
      name: 'submit-an-app',
      title: 'Submit an app',
      intro: 'What it does, what it needs to see, and what it costs.',
      submit: 'Send it for review',
      done: 'It is with our reviewers. They answer within five days.',
    },
  ],
);
