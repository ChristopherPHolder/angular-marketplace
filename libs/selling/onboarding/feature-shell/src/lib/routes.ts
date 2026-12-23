import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Becoming a seller.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('selling/onboarding'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Start selling',
        resolve: { page: pageLayout('selling/onboarding/start-selling') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/onboarding/feature-start-selling'
            )
          ).StartSellingPage,
      },
      {
        path: 'business-details',
        title: 'Business details',
        resolve: { page: pageLayout('selling/onboarding/business-details') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/onboarding/feature-business-details'
            )
          ).BusinessDetailsPage,
      },
    ],
  },
];
