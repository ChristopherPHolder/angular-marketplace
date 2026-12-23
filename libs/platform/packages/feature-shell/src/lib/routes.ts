import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What clients pay for.
 * Only for people with `platform.packages.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('platform.packages.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Packages',
        resolve: { page: pageLayout('platform/packages/packages') },
        loadComponent: async () =>
          (await import('@marketplace/platform/packages/feature-packages'))
            .PackagesPage,
      },
      {
        path: 'package/:id',
        title: 'Package',
        resolve: { page: pageLayout('platform/packages/package') },
        loadComponent: async () =>
          (await import('@marketplace/platform/packages/feature-package'))
            .PackagePage,
      },
    ],
  },
];
