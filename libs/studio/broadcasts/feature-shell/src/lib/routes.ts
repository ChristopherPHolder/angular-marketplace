import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Messages to many.
 * Only for people with `studio.broadcasts.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.broadcasts.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Broadcasts',
        resolve: { page: pageLayout('studio/broadcasts/broadcasts') },
        loadComponent: async () =>
          (await import('@marketplace/studio/broadcasts/feature-broadcasts'))
            .BroadcastsPage,
      },
      {
        path: 'create-a-broadcast',
        title: 'Create a broadcast',
        resolve: { page: pageLayout('studio/broadcasts/create-a-broadcast') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/broadcasts/feature-create-a-broadcast'
            )
          ).CreateABroadcastPage,
      },
    ],
  },
];
