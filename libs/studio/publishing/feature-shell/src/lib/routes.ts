import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What is waiting, when it becomes visible, and what was there before.
 * Only for people with `studio.publishing.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.publishing.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Changes',
        resolve: { page: pageLayout('studio/publishing/changes') },
        loadComponent: async () =>
          (await import('@marketplace/studio/publishing/feature-changes'))
            .ChangesPage,
      },
      {
        path: 'publish',
        title: 'Publish',
        resolve: { page: pageLayout('studio/publishing/publish') },
        loadComponent: async () =>
          (await import('@marketplace/studio/publishing/feature-publish'))
            .PublishPage,
      },
      {
        path: 'versions',
        title: 'Versions',
        resolve: { page: pageLayout('studio/publishing/versions') },
        loadComponent: async () =>
          (await import('@marketplace/studio/publishing/feature-versions'))
            .VersionsPage,
      },
    ],
  },
];
