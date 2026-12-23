import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Targets for each seller.
 * Only for people with `quoting.quotas.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/quotas'),
      permissionGuard('quoting.quotas.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sales quotas',
        resolve: { page: pageLayout('quoting/quotas/sales-quotas') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/quotas/feature-sales-quotas'))
            .SalesQuotasPage,
      },
      {
        path: 'sales-quota/:id',
        title: 'Sales quota',
        resolve: { page: pageLayout('quoting/quotas/sales-quota') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/quotas/feature-sales-quota'))
            .SalesQuotaPage,
      },
      {
        path: 'set-a-quota',
        title: 'Set a quota',
        resolve: { page: pageLayout('quoting/quotas/set-a-quota') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/quotas/feature-set-a-quota'))
            .SetAQuotaPage,
      },
      {
        path: 'quota-attainment',
        title: 'Quota attainment',
        resolve: { page: pageLayout('quoting/quotas/quota-attainment') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/quotas/feature-quota-attainment'))
            .QuotaAttainmentPage,
      },
      {
        path: 'adjust-a-quota/:id',
        title: 'Adjust a quota',
        resolve: { page: pageLayout('quoting/quotas/adjust-a-quota') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/quotas/feature-adjust-a-quota'))
            .AdjustAQuotaPage,
      },
    ],
  },
];
