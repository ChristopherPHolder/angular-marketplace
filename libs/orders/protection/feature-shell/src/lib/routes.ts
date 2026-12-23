import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What happens when something goes wrong.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('orders/protection')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Buyer protection',
        resolve: { page: pageLayout('orders/protection/buyer-protection') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/orders/protection/feature-buyer-protection'
            )
          ).BuyerProtectionPage,
      },
    ],
  },
];
