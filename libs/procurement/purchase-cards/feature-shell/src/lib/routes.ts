import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Company cards for small purchases.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/purchase-cards'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Purchase cards',
        resolve: {
          page: pageLayout('procurement/purchase-cards/purchase-cards'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-cards/feature-purchase-cards'
            )
          ).PurchaseCardsPage,
      },
      {
        path: 'purchase-card/:id',
        title: 'Purchase card',
        resolve: {
          page: pageLayout('procurement/purchase-cards/purchase-card'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-cards/feature-purchase-card'
            )
          ).PurchaseCardPage,
      },
      {
        path: 'request-a-card',
        title: 'Request a card',
        resolve: {
          page: pageLayout('procurement/purchase-cards/request-a-card'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-cards/feature-request-a-card'
            )
          ).RequestACardPage,
      },
      {
        path: 'card-spending',
        title: 'Card spending',
        resolve: {
          page: pageLayout('procurement/purchase-cards/card-spending'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-cards/feature-card-spending'
            )
          ).CardSpendingPage,
      },
      {
        path: 'change-a-card-limit',
        title: 'Change a card limit',
        resolve: {
          page: pageLayout('procurement/purchase-cards/change-a-card-limit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/purchase-cards/feature-change-a-card-limit'
            )
          ).ChangeACardLimitPage,
      },
    ],
  },
];
