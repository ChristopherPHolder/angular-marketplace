import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Goods the supplier sends straight to the buyer.
 * Only for people with `fulfilment.dropship.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/dropship'),
      permissionGuard('fulfilment.dropship.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Direct shipments',
        resolve: { page: pageLayout('fulfilment/dropship/direct-shipments') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/dropship/feature-direct-shipments'
            )
          ).DirectShipmentsPage,
      },
      {
        path: 'direct-shipment/:id',
        title: 'Direct shipment',
        resolve: { page: pageLayout('fulfilment/dropship/direct-shipment') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/dropship/feature-direct-shipment'
            )
          ).DirectShipmentPage,
      },
      {
        path: 'send-an-order-to-a-supplier',
        title: 'Send an order to a supplier',
        resolve: {
          page: pageLayout('fulfilment/dropship/send-an-order-to-a-supplier'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/dropship/feature-send-an-order-to-a-supplier'
            )
          ).SendAnOrderToASupplierPage,
      },
      {
        path: 'supplier-speed',
        title: 'Supplier speed',
        resolve: { page: pageLayout('fulfilment/dropship/supplier-speed') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/dropship/feature-supplier-speed'
            )
          ).SupplierSpeedPage,
      },
      {
        path: 'chase-a-shipment',
        title: 'Chase a shipment',
        resolve: { page: pageLayout('fulfilment/dropship/chase-a-shipment') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/dropship/feature-chase-a-shipment'
            )
          ).ChaseAShipmentPage,
      },
    ],
  },
];
