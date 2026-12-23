import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What the market has to say.
 * Visitors sign in first.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Notifications',
        resolve: { page: pageLayout('communication/inbox/notifications') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/communication/inbox/feature-notifications'
            )
          ).NotificationsPage,
      },
    ],
  },
];
