import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Systems a market can connect.
 * Only for people with `platform.source-catalog.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('platform.source-catalog.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Available sources',
        resolve: {
          page: pageLayout('platform/source-catalog/available-sources'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/platform/source-catalog/feature-available-sources'
            )
          ).AvailableSourcesPage,
      },
    ],
  },
];
