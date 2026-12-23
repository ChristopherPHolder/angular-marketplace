import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What the company owes.
 * Only for people with `finance.payables.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/payables'),
      permissionGuard('finance.payables.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Bills to pay',
        resolve: { page: pageLayout('finance/payables/bills-to-pay') },
        loadComponent: async () =>
          (await import('@marketplace/finance/payables/feature-bills-to-pay'))
            .BillsToPayPage,
      },
      {
        path: 'pay-bills',
        title: 'Pay bills',
        resolve: { page: pageLayout('finance/payables/pay-bills') },
        loadComponent: async () =>
          (await import('@marketplace/finance/payables/feature-pay-bills'))
            .PayBillsPage,
      },
    ],
  },
];
