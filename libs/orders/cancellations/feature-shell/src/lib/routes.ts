import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Stopping an order in time.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/cancellations'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cancel an order',
        resolve: { page: pageLayout('orders/cancellations/cancel-an-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/orders/cancellations/feature-cancel-an-order'
            )
          ).CancelAnOrderPage,
      },
    ],
  },
];
