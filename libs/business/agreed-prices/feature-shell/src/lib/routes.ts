import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Prices agreed for your company.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/agreed-prices'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Agreed prices',
        resolve: { page: pageLayout('business/agreed-prices/agreed-prices') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/agreed-prices/feature-agreed-prices'
            )
          ).AgreedPricesPage,
      },
    ],
  },
];
