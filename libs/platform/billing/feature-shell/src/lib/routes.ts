import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What clients owe.
 * Only for people with `platform.billing.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('platform.billing.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Client bills',
        resolve: { page: pageLayout('platform/billing/client-bills') },
        loadComponent: async () =>
          (await import('@marketplace/platform/billing/feature-client-bills'))
            .ClientBillsPage,
      },
      {
        path: 'client-bill/:id',
        title: 'Client bill',
        resolve: { page: pageLayout('platform/billing/client-bill') },
        loadComponent: async () =>
          (await import('@marketplace/platform/billing/feature-client-bill'))
            .ClientBillPage,
      },
    ],
  },
];
