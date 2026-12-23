import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Customers who stopped coming.
 * Only for people with `customers.win-back.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/win-back'),
      permissionGuard('customers.win-back.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customers at risk',
        resolve: { page: pageLayout('customers/win-back/customers-at-risk') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/win-back/feature-customers-at-risk'
            )
          ).CustomersAtRiskPage,
      },
      {
        path: 'win-a-customer-back',
        title: 'Win a customer back',
        resolve: { page: pageLayout('customers/win-back/win-a-customer-back') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/win-back/feature-win-a-customer-back'
            )
          ).WinACustomerBackPage,
      },
    ],
  },
];
