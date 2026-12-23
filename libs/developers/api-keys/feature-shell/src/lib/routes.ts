import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The keys that let programs in.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/api-keys'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Api keys',
        resolve: { page: pageLayout('developers/api-keys/api-keys') },
        loadComponent: async () =>
          (await import('@marketplace/developers/api-keys/feature-api-keys'))
            .ApiKeysPage,
      },
      {
        path: 'create-an-api-key',
        title: 'Create an api key',
        resolve: { page: pageLayout('developers/api-keys/create-an-api-key') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/api-keys/feature-create-an-api-key'
            )
          ).CreateAnApiKeyPage,
      },
    ],
  },
];
