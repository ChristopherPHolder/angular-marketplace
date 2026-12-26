import { pagesOf } from '@marketplace/core/kinds/feature';
import { InboxStore } from '@marketplace/communication/inbox/data-access';
import { NOTIFICATION_VIEWS } from '@marketplace/entities/notification/ui';

/** What the market has to say. */
export const routes = pagesOf(
  {
    domain: 'communication/inbox',
    access: 'signed-in',
    isAlwaysOn: true,
    store: InboxStore,
    views: NOTIFICATION_VIEWS,
  },
  [
    {
      page: 'own',
      name: 'notifications',
      title: 'Notifications',
      load: async () =>
        (await import('@marketplace/communication/inbox/feature-notifications'))
          .NotificationsPage,
    },
  ],
);
