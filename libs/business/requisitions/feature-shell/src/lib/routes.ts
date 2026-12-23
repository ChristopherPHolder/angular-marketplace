import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Asking to buy something.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/requisitions'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Purchase requests',
        resolve: {
          page: pageLayout('business/requisitions/purchase-requests'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/requisitions/feature-purchase-requests'
            )
          ).PurchaseRequestsPage,
      },
      {
        path: 'purchase-request/:id',
        title: 'Purchase request',
        resolve: { page: pageLayout('business/requisitions/purchase-request') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/requisitions/feature-purchase-request'
            )
          ).PurchaseRequestPage,
      },
      {
        path: 'ask-to-buy-something',
        title: 'Ask to buy something',
        resolve: {
          page: pageLayout('business/requisitions/ask-to-buy-something'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/requisitions/feature-ask-to-buy-something'
            )
          ).AskToBuySomethingPage,
      },
    ],
  },
];
