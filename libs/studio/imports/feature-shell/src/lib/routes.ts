import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Bringing things over.
 * Only for people with `studio.imports.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.imports.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Import runs',
        resolve: { page: pageLayout('studio/imports/import-runs') },
        loadComponent: async () =>
          (await import('@marketplace/studio/imports/feature-import-runs'))
            .ImportRunsPage,
      },
      {
        path: 'import-run/:id',
        title: 'Import run',
        resolve: { page: pageLayout('studio/imports/import-run') },
        loadComponent: async () =>
          (await import('@marketplace/studio/imports/feature-import-run'))
            .ImportRunPage,
      },
    ],
  },
];
