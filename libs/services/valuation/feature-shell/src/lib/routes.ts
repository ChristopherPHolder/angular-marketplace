import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * What something is worth.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('services/valuation')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Value my item',
        resolve: { page: pageLayout('services/valuation/value-my-item') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/services/valuation/feature-value-my-item'
            )
          ).ValueMyItemPage,
      },
    ],
  },
];
