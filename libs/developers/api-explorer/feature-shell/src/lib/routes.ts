import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Trying a request before writing any code.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/api-explorer'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Api explorer',
        resolve: { page: pageLayout('developers/api-explorer/api-explorer') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/api-explorer/feature-api-explorer'
            )
          ).ApiExplorerPage,
      },
      {
        path: 'endpoint/:id',
        title: 'Endpoint',
        resolve: { page: pageLayout('developers/api-explorer/endpoint') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/api-explorer/feature-endpoint'
            )
          ).EndpointPage,
      },
    ],
  },
];
