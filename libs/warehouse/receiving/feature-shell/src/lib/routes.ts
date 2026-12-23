import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Taking in what was ordered.
 * Only for people with `warehouse.receiving.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/receiving'),
      permissionGuard('warehouse.receiving.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Expected deliveries',
        resolve: {
          page: pageLayout('warehouse/receiving/expected-deliveries'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/receiving/feature-expected-deliveries'
            )
          ).ExpectedDeliveriesPage,
      },
      {
        path: 'receive-a-delivery',
        title: 'Receive a delivery',
        resolve: { page: pageLayout('warehouse/receiving/receive-a-delivery') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/warehouse/receiving/feature-receive-a-delivery'
            )
          ).ReceiveADeliveryPage,
      },
    ],
  },
];
