import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a supplier sees about its buyers.
 * Only for people with `sourcing.supplier-portal.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/supplier-portal'),
      permissionGuard('sourcing.supplier-portal.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Orders from buyers',
        resolve: {
          page: pageLayout('sourcing/supplier-portal/orders-from-buyers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-portal/feature-orders-from-buyers'
            )
          ).OrdersFromBuyersPage,
      },
      {
        path: 'buyer-order/:id',
        title: 'Buyer order',
        resolve: { page: pageLayout('sourcing/supplier-portal/buyer-order') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-portal/feature-buyer-order'
            )
          ).BuyerOrderPage,
      },
      {
        path: 'confirm-a-buyer-order',
        title: 'Confirm a buyer order',
        resolve: {
          page: pageLayout('sourcing/supplier-portal/confirm-a-buyer-order'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-portal/feature-confirm-a-buyer-order'
            )
          ).ConfirmABuyerOrderPage,
      },
      {
        path: 'supplier-overview',
        title: 'Supplier overview',
        resolve: {
          page: pageLayout('sourcing/supplier-portal/supplier-overview'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-portal/feature-supplier-overview'
            )
          ).SupplierOverviewPage,
      },
      {
        path: 'announce-a-shipment',
        title: 'Announce a shipment',
        resolve: {
          page: pageLayout('sourcing/supplier-portal/announce-a-shipment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-portal/feature-announce-a-shipment'
            )
          ).AnnounceAShipmentPage,
      },
    ],
  },
];
