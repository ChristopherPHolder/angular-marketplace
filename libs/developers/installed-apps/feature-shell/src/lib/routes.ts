import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Apps that work in your account.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/installed-apps'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Installed apps',
        resolve: {
          page: pageLayout('developers/installed-apps/installed-apps'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/installed-apps/feature-installed-apps'
            )
          ).InstalledAppsPage,
      },
      {
        path: 'app-settings/:id',
        title: 'App settings',
        resolve: { page: pageLayout('developers/installed-apps/app-settings') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/installed-apps/feature-app-settings'
            )
          ).AppSettingsPage,
      },
    ],
  },
];
