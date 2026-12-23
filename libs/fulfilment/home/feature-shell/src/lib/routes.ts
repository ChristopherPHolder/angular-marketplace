import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Orders waiting to leave, and the trouble in their way.
 * Only for people with `fulfilment.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/home'),
      permissionGuard('fulfilment.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Orders to fulfil',
        resolve: { page: pageLayout('fulfilment/home/orders-to-fulfil') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/home/feature-orders-to-fulfil'
            )
          ).OrdersToFulfilPage,
      },
      {
        path: 'fulfilment-order/:id',
        title: 'Fulfilment order',
        resolve: { page: pageLayout('fulfilment/home/fulfilment-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/home/feature-fulfilment-order'
            )
          ).FulfilmentOrderPage,
      },
      {
        path: 'create-a-manual-order',
        title: 'Create a manual order',
        resolve: { page: pageLayout('fulfilment/home/create-a-manual-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/home/feature-create-a-manual-order'
            )
          ).CreateAManualOrderPage,
      },
      {
        path: 'fulfilment-control',
        title: 'Fulfilment control',
        resolve: { page: pageLayout('fulfilment/home/fulfilment-control') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/home/feature-fulfilment-control'
            )
          ).FulfilmentControlPage,
      },
      {
        path: 'reassign-orders-in-bulk',
        title: 'Reassign orders in bulk',
        resolve: {
          page: pageLayout('fulfilment/home/reassign-orders-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/home/feature-reassign-orders-in-bulk'
            )
          ).ReassignOrdersInBulkPage,
      },
    ],
  },
];
