import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who looks after whom.
 * Only for people with `customers.portfolios.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/portfolios'),
      permissionGuard('customers.portfolios.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My customers',
        resolve: { page: pageLayout('customers/portfolios/my-customers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/portfolios/feature-my-customers'
            )
          ).MyCustomersPage,
      },
      {
        path: 'hand-over-customers',
        title: 'Hand over customers',
        resolve: {
          page: pageLayout('customers/portfolios/hand-over-customers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/portfolios/feature-hand-over-customers'
            )
          ).HandOverCustomersPage,
      },
    ],
  },
];
