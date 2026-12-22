import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * When buyer and seller can't agree.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/claims'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Claims',
        resolve: { page: pageLayout('orders/claims/claims') },
        loadComponent: async () =>
          (await import('@marketplace/orders/claims/feature-claims'))
            .ClaimsPage,
      },
      {
        path: 'open-a-claim',
        title: 'Open a claim',
        resolve: { page: pageLayout('orders/claims/open-a-claim') },
        loadComponent: async () =>
          (await import('@marketplace/orders/claims/feature-open-a-claim'))
            .OpenAClaimPage,
      },
      {
        path: 'claim/:id',
        title: 'Claim',
        resolve: { page: pageLayout('orders/claims/claim') },
        loadComponent: async () =>
          (await import('@marketplace/orders/claims/feature-claim')).ClaimPage,
      },
    ],
  },
];
