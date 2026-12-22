import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Which event tells whom.
 * Only for people with `studio.notification-rules.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.notification-rules.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Notification rules',
        resolve: {
          page: pageLayout('studio/notification-rules/notification-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/notification-rules/feature-notification-rules'
            )
          ).NotificationRulesPage,
      },
    ],
  },
];
