import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Looking into orders.
 * Only for people with `operations.order-admin.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.order-admin.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Order lookup',
        resolve: { page: pageLayout('operations/order-admin/order-lookup') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/order-admin/feature-order-lookup'
            )
          ).OrderLookupPage,
      },
      {
        path: 'order-record/:id',
        title: 'Order record',
        resolve: { page: pageLayout('operations/order-admin/order-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/order-admin/feature-order-record'
            )
          ).OrderRecordPage,
      },
    ],
  },
];
