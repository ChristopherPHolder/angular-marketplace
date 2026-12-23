import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Apps others built, to add to your account.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/app-store'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'App store',
        resolve: { page: pageLayout('developers/app-store/app-store') },
        loadComponent: async () =>
          (await import('@marketplace/developers/app-store/feature-app-store'))
            .AppStorePage,
      },
      {
        path: 'app-page/:id',
        title: 'App page',
        resolve: { page: pageLayout('developers/app-store/app-page') },
        loadComponent: async () =>
          (await import('@marketplace/developers/app-store/feature-app-page'))
            .AppPagePage,
      },
      {
        path: 'install-an-app',
        title: 'Install an app',
        resolve: { page: pageLayout('developers/app-store/install-an-app') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/app-store/feature-install-an-app'
            )
          ).InstallAnAppPage,
      },
    ],
  },
];
