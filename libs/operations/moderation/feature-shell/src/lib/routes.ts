import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Looking at listings before others do.
 * Whoever may look sees the queue. Only those who decide change the rules.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.moderation.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Review queue',
        resolve: { page: pageLayout('operations/moderation/review-queue') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/moderation/feature-review-queue'
            )
          ).ReviewQueuePage,
      },
      {
        path: 'house-rules',
        title: 'House rules',
        canMatch: [permissionGuard('operations.moderation.manage')],
        resolve: { page: pageLayout('operations/moderation/house-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/moderation/feature-house-rules'
            )
          ).HouseRulesPage,
      },
    ],
  },
];
