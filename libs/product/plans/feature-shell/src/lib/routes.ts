import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Choosing between plans.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/plans')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Compare plans',
        resolve: { page: pageLayout('product/plans/compare-plans') },
        loadComponent: async () =>
          (await import('@marketplace/product/plans/feature-compare-plans'))
            .ComparePlansPage,
      },
    ],
  },
];
