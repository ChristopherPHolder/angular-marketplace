import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What the tax office needs.
 * Only for people with `earnings.tax-reports.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('earnings/tax-reports'),
      permissionGuard('earnings.tax-reports.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tax reports',
        resolve: { page: pageLayout('earnings/tax-reports/tax-reports') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/earnings/tax-reports/feature-tax-reports'
            )
          ).TaxReportsPage,
      },
      {
        path: 'tax-details',
        title: 'Tax details',
        resolve: { page: pageLayout('earnings/tax-reports/tax-details') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/earnings/tax-reports/feature-tax-details'
            )
          ).TaxDetailsPage,
      },
    ],
  },
];
