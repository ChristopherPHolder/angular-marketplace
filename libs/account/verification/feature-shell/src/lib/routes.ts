import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Showing that somebody is real.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('account/verification'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Identity check',
        resolve: { page: pageLayout('account/verification/identity-check') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/account/verification/feature-identity-check'
            )
          ).IdentityCheckPage,
      },
      {
        path: 'business-check',
        title: 'Business check',
        resolve: { page: pageLayout('account/verification/business-check') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/account/verification/feature-business-check'
            )
          ).BusinessCheckPage,
      },
    ],
  },
];
