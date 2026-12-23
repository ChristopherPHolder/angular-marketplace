import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * How the market behaves for somebody.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Notification settings',
    canMatch: [signedInGuard],
    resolve: { page: pageLayout('account/preferences/notification-settings') },
    loadComponent: async () =>
      (
        await import(
          '@marketplace/account/preferences/feature-notification-settings'
        )
      ).NotificationSettingsPage,
  },
  {
    path: 'reading-and-display',
    title: 'Reading and display',
    resolve: { page: pageLayout('account/preferences/reading-and-display') },
    loadComponent: async () =>
      (
        await import(
          '@marketplace/account/preferences/feature-reading-and-display'
        )
      ).ReadingAndDisplayPage,
  },
];
