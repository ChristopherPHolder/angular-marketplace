import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What comes in.
 * Only for people with `insights.revenue.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/revenue'),
      permissionGuard('insights.revenue.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Revenue',
        resolve: { page: pageLayout('insights/revenue/revenue') },
        loadComponent: async () =>
          (await import('@marketplace/insights/revenue/feature-revenue'))
            .RevenuePage,
      },
      {
        path: 'revenue-by-listing',
        title: 'Revenue by listing',
        resolve: { page: pageLayout('insights/revenue/revenue-by-listing') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/revenue/feature-revenue-by-listing'
            )
          ).RevenueByListingPage,
      },
    ],
  },
];
