import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money others still owe.
 * Only for people with `finance.receivables.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/receivables'),
      permissionGuard('finance.receivables.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Open invoices',
        resolve: { page: pageLayout('finance/receivables/open-invoices') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/receivables/feature-open-invoices'
            )
          ).OpenInvoicesPage,
      },
      {
        path: 'open-invoice/:id',
        title: 'Open invoice',
        resolve: { page: pageLayout('finance/receivables/open-invoice') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/receivables/feature-open-invoice'
            )
          ).OpenInvoicePage,
      },
    ],
  },
];
