import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who buys.
 * Only for people with `insights.customers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insights/customers'),
      permissionGuard('insights.customers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customers',
        resolve: { page: pageLayout('insights/customers/customers') },
        loadComponent: async () =>
          (await import('@marketplace/insights/customers/feature-customers'))
            .CustomersPage,
      },
      {
        path: 'repeat-buyers',
        title: 'Repeat buyers',
        resolve: { page: pageLayout('insights/customers/repeat-buyers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insights/customers/feature-repeat-buyers'
            )
          ).RepeatBuyersPage,
      },
    ],
  },
];
