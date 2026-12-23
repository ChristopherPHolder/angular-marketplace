import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where a market lives.
 * Only for people with `studio.web-addresses.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.web-addresses.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Web addresses',
        resolve: { page: pageLayout('studio/web-addresses/web-addresses') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/web-addresses/feature-web-addresses'
            )
          ).WebAddressesPage,
      },
    ],
  },
];
