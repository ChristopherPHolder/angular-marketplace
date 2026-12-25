import { pagesOf } from '@marketplace/core/kinds/feature';
import { BroadcastsStore } from '@marketplace/studio/broadcasts/data-access';
import { NOTIFICATION_VIEWS } from '@marketplace/entities/notification/ui';

/** Messages to many. */
export const routes = pagesOf(
  {
    domain: 'studio/broadcasts',
    access: 'permission',
    isAlwaysOn: true,
    store: BroadcastsStore,
    views: NOTIFICATION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'broadcasts',
      title: 'Broadcasts',
      intro: 'What you sent, and who read it.',
    },
    {
      page: 'create',
      name: 'create-a-broadcast',
      title: 'Create a broadcast',
      intro: 'Say one thing, and say why it matters today.',
      submit: 'Send it',
      done: 'It goes out in ten minutes. Until then you can stop it.',
    },
  ],
);
