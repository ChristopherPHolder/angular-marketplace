import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a seller sold.
 * Only for people with `selling.sales.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/sales'),
      permissionGuard('selling.sales.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sales',
        resolve: { page: pageLayout('selling/sales/sales') },
        loadComponent: async () =>
          (await import('@marketplace/selling/sales/feature-sales')).SalesPage,
      },
      {
        path: 'sale/:id',
        title: 'Sale',
        resolve: { page: pageLayout('selling/sales/sale') },
        loadComponent: async () =>
          (await import('@marketplace/selling/sales/feature-sale')).SalePage,
      },
    ],
  },
];
