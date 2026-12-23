import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Phoning customers.
 * Only for people with `customers.calls.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/calls'),
      permissionGuard('customers.calls.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Call list',
        resolve: { page: pageLayout('customers/calls/call-list') },
        loadComponent: async () =>
          (await import('@marketplace/customers/calls/feature-call-list'))
            .CallListPage,
      },
      {
        path: 'log-a-call',
        title: 'Log a call',
        resolve: { page: pageLayout('customers/calls/log-a-call') },
        loadComponent: async () =>
          (await import('@marketplace/customers/calls/feature-log-a-call'))
            .LogACallPage,
      },
    ],
  },
];
