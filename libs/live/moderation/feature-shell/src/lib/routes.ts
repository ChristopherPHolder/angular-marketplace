import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Keeping the chat friendly.
 * Only for people with `live.moderation.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('live/moderation'),
      permissionGuard('live.moderation.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Show moderation',
        resolve: { page: pageLayout('live/moderation/show-moderation') },
        loadComponent: async () =>
          (await import('@marketplace/live/moderation/feature-show-moderation'))
            .ShowModerationPage,
      },
    ],
  },
];
