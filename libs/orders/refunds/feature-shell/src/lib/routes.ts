import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Getting money back.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/refunds'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Refunds',
        resolve: { page: pageLayout('orders/refunds/refunds') },
        loadComponent: async () =>
          (await import('@marketplace/orders/refunds/feature-refunds'))
            .RefundsPage,
      },
      {
        path: 'refund/:id',
        title: 'Refund',
        resolve: { page: pageLayout('orders/refunds/refund') },
        loadComponent: async () =>
          (await import('@marketplace/orders/refunds/feature-refund'))
            .RefundPage,
      },
    ],
  },
];
