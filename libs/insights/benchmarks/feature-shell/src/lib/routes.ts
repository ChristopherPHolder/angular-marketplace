import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How a seller compares.
 * Only for people with `insights.benchmarks.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/benchmarks'),
      permissionGuard('insights.benchmarks.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Compare with similar sellers',
        resolve: {
          page: pageLayout('insights/benchmarks/compare-with-similar-sellers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/benchmarks/feature-compare-with-similar-sellers'
            )
          ).CompareWithSimilarSellersPage,
      },
      {
        path: 'price-position',
        title: 'Price position',
        resolve: { page: pageLayout('insights/benchmarks/price-position') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/benchmarks/feature-price-position'
            )
          ).PricePositionPage,
      },
    ],
  },
];
