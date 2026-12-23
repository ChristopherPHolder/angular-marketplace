import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What to do for customers today.
 * Only for people with `customers.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/today'),
      permissionGuard('customers.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customers today',
        resolve: { page: pageLayout('customers/today/customers-today') },
        loadComponent: async () =>
          (await import('@marketplace/customers/today/feature-customers-today'))
            .CustomersTodayPage,
      },
    ],
  },
];
