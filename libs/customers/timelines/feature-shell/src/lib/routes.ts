import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Every contact with a customer.
 * Only for people with `customers.timelines.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/timelines'),
      permissionGuard('customers.timelines.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customers',
        resolve: { page: pageLayout('customers/timelines/customers') },
        loadComponent: async () =>
          (await import('@marketplace/customers/timelines/feature-customers'))
            .CustomersPage,
      },
      {
        path: 'customer-timeline/:id',
        title: 'Customer timeline',
        resolve: { page: pageLayout('customers/timelines/customer-timeline') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/timelines/feature-customer-timeline'
            )
          ).CustomerTimelinePage,
      },
    ],
  },
];
