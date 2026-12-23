import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * New versions.
 * Only for people with `platform.releases.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('platform.releases.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Releases',
        resolve: { page: pageLayout('platform/releases/releases') },
        loadComponent: async () =>
          (await import('@marketplace/platform/releases/feature-releases'))
            .ReleasesPage,
      },
    ],
  },
];
