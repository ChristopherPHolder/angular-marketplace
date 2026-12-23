import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What goes to the tax office.
 * Only for people with `finance.tax-returns.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/tax-returns'),
      permissionGuard('finance.tax-returns.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tax returns',
        resolve: { page: pageLayout('finance/tax-returns/tax-returns') },
        loadComponent: async () =>
          (await import('@marketplace/finance/tax-returns/feature-tax-returns'))
            .TaxReturnsPage,
      },
      {
        path: 'tax-return/:id',
        title: 'Tax return',
        resolve: { page: pageLayout('finance/tax-returns/tax-return') },
        loadComponent: async () =>
          (await import('@marketplace/finance/tax-returns/feature-tax-return'))
            .TaxReturnPage,
      },
    ],
  },
];
