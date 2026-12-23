import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What others see about somebody.
 * Visitors sign in first.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Profile',
        resolve: { page: pageLayout('account/profile/profile') },
        loadComponent: async () =>
          (await import('@marketplace/account/profile/feature-profile'))
            .ProfilePage,
      },
    ],
  },
];
