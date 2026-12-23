import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Goods that do not meet the standard.
 * Only for people with `quality.nonconformities.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/nonconformities'),
      permissionGuard('quality.nonconformities.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Nonconformities',
        resolve: {
          page: pageLayout('quality/nonconformities/nonconformities'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/nonconformities/feature-nonconformities'
            )
          ).NonconformitiesPage,
      },
      {
        path: 'nonconformity/:id',
        title: 'Nonconformity',
        resolve: { page: pageLayout('quality/nonconformities/nonconformity') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/nonconformities/feature-nonconformity'
            )
          ).NonconformityPage,
      },
      {
        path: 'report-a-nonconformity',
        title: 'Report a nonconformity',
        resolve: {
          page: pageLayout('quality/nonconformities/report-a-nonconformity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/nonconformities/feature-report-a-nonconformity'
            )
          ).ReportANonconformityPage,
      },
      {
        path: 'defect-pareto',
        title: 'Defect pareto',
        resolve: { page: pageLayout('quality/nonconformities/defect-pareto') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/nonconformities/feature-defect-pareto'
            )
          ).DefectParetoPage,
      },
      {
        path: 'decide-what-to-do-with-stock',
        title: 'Decide what to do with stock',
        resolve: {
          page: pageLayout(
            'quality/nonconformities/decide-what-to-do-with-stock',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/nonconformities/feature-decide-what-to-do-with-stock'
            )
          ).DecideWhatToDoWithStockPage,
      },
    ],
  },
];
