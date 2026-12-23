import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Orders that travel in more than one parcel.
 * Only for people with `fulfilment.splits.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/splits'),
      permissionGuard('fulfilment.splits.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Split orders',
        resolve: { page: pageLayout('fulfilment/splits/split-orders') },
        loadComponent: async () =>
          (await import('@marketplace/fulfilment/splits/feature-split-orders'))
            .SplitOrdersPage,
      },
      {
        path: 'split-plan/:id',
        title: 'Split plan',
        resolve: { page: pageLayout('fulfilment/splits/split-plan') },
        loadComponent: async () =>
          (await import('@marketplace/fulfilment/splits/feature-split-plan'))
            .SplitPlanPage,
      },
      {
        path: 'split-an-order',
        title: 'Split an order',
        resolve: { page: pageLayout('fulfilment/splits/split-an-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/splits/feature-split-an-order'
            )
          ).SplitAnOrderPage,
      },
      {
        path: 'split-cost',
        title: 'Split cost',
        resolve: { page: pageLayout('fulfilment/splits/split-cost') },
        loadComponent: async () =>
          (await import('@marketplace/fulfilment/splits/feature-split-cost'))
            .SplitCostPage,
      },
      {
        path: 'merge-parcels',
        title: 'Merge parcels',
        resolve: { page: pageLayout('fulfilment/splits/merge-parcels') },
        loadComponent: async () =>
          (await import('@marketplace/fulfilment/splits/feature-merge-parcels'))
            .MergeParcelsPage,
      },
    ],
  },
];
