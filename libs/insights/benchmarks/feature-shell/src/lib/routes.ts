import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

import { COMPARE_WITH_SIMILAR_SELLERS, PRICE_POSITION } from './reports';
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
        title: COMPARE_WITH_SIMILAR_SELLERS.title,
        data: { report: COMPARE_WITH_SIMILAR_SELLERS },
        resolve: {
          page: pageLayout('insights/benchmarks/compare-with-similar-sellers'),
        },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
      {
        path: 'price-position',
        title: PRICE_POSITION.title,
        data: { report: PRICE_POSITION },
        resolve: { page: pageLayout('insights/benchmarks/price-position') },
        loadComponent: async () =>
          (await import('@marketplace/core/reporting/feature')).ReportPage,
      },
    ],
  },
];
