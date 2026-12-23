import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where a market gets its things from.
 * Only for people with `studio.sources.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.sources.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Connected sources',
        resolve: { page: pageLayout('studio/sources/connected-sources') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/sources/feature-connected-sources'
            )
          ).ConnectedSourcesPage,
      },
      {
        path: 'connect-a-source',
        title: 'Connect a source',
        resolve: { page: pageLayout('studio/sources/connect-a-source') },
        loadComponent: async () =>
          (await import('@marketplace/studio/sources/feature-connect-a-source'))
            .ConnectASourcePage,
      },
      {
        path: 'source-choice/:id',
        title: 'Source choice',
        resolve: { page: pageLayout('studio/sources/source-choice') },
        loadComponent: async () =>
          (await import('@marketplace/studio/sources/feature-source-choice'))
            .SourceChoicePage,
      },
      {
        path: 'field-matching',
        title: 'Field matching',
        resolve: { page: pageLayout('studio/sources/field-matching') },
        loadComponent: async () =>
          (await import('@marketplace/studio/sources/feature-field-matching'))
            .FieldMatchingPage,
      },
    ],
  },
];
