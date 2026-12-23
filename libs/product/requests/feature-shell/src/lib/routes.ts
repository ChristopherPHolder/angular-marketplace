import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Asking for a price for something made to order.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/requests')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ask for a quote',
        resolve: { page: pageLayout('product/requests/ask-for-a-quote') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/requests/feature-ask-for-a-quote'
            )
          ).AskForAQuotePage,
      },
      {
        path: 'compare-quotes',
        title: 'Compare quotes',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('product/requests/compare-quotes') },
        loadComponent: async () =>
          (await import('@marketplace/product/requests/feature-compare-quotes'))
            .CompareQuotesPage,
      },
      {
        path: 'my-requests',
        title: 'My requests',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('product/requests/my-requests') },
        loadComponent: async () =>
          (await import('@marketplace/product/requests/feature-my-requests'))
            .MyRequestsPage,
      },
      {
        path: 'request/:id',
        title: 'Request',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('product/requests/request') },
        loadComponent: async () =>
          (await import('@marketplace/product/requests/feature-request'))
            .RequestPage,
      },
    ],
  },
];
