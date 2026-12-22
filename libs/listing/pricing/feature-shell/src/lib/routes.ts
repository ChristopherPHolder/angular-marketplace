import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Whether a price is a good one.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('listing/pricing')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Price guide',
        resolve: { page: pageLayout('listing/pricing/price-guide') },
        loadComponent: async () =>
          (await import('@marketplace/listing/pricing/feature-price-guide'))
            .PriceGuidePage,
      },
    ],
  },
];
