import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Ordering by article number.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/quick-order'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Quick order',
        resolve: { page: pageLayout('business/quick-order/quick-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/quick-order/feature-quick-order'
            )
          ).QuickOrderPage,
      },
    ],
  },
];
