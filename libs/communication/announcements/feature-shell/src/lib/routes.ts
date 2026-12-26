import { pagesOf } from '@marketplace/core/kinds/feature';
import { AnnouncementsStore } from '@marketplace/communication/announcements/data-access';
import { NOTIFICATION_VIEWS } from '@marketplace/entities/notification/ui';

/** News for everyone. */
export const routes = pagesOf(
  {
    domain: 'communication/announcements',
    store: AnnouncementsStore,
    views: NOTIFICATION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'announcements',
      title: 'Announcements',
      intro: 'What is new on this market.',
      always: { channel: 'inbox' },
    },
  ],
);
