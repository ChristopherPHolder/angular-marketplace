import { pagesOf } from '@marketplace/core/kinds/feature';

/** How the market behaves for somebody. */
export const routes = pagesOf(
  { domain: 'account/preferences', isAlwaysOn: true },
  [
    {
      page: 'own',
      name: 'notification-settings',
      title: 'Notification settings',
      signedIn: true,
      load: async () =>
        (
          await import(
            '@marketplace/account/preferences/feature-notification-settings'
          )
        ).NotificationSettingsPage,
    },
    {
      page: 'own',
      name: 'reading-and-display',
      title: 'Reading and display',
      load: async () =>
        (
          await import(
            '@marketplace/account/preferences/feature-reading-and-display'
          )
        ).ReadingAndDisplayPage,
    },
  ],
);
