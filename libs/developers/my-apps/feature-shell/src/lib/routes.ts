import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Apps you built.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/my-apps'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My apps',
        resolve: { page: pageLayout('developers/my-apps/my-apps') },
        loadComponent: async () =>
          (await import('@marketplace/developers/my-apps/feature-my-apps'))
            .MyAppsPage,
      },
      {
        path: 'app-details/:id',
        title: 'App details',
        resolve: { page: pageLayout('developers/my-apps/app-details') },
        loadComponent: async () =>
          (await import('@marketplace/developers/my-apps/feature-app-details'))
            .AppDetailsPage,
      },
      {
        path: 'submit-an-app',
        title: 'Submit an app',
        resolve: { page: pageLayout('developers/my-apps/submit-an-app') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/my-apps/feature-submit-an-app'
            )
          ).SubmitAnAppPage,
      },
    ],
  },
];
