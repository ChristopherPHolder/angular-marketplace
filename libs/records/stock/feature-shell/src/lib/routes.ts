import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Stock and buying: the records of the market.
 * Only for people with `records.stock.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.stock.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'items' },
      {
        path: 'items',
        title: 'Items',
        resolve: { page: pageLayout('records/stock/items') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-items')).ItemsPage,
      },
      {
        path: 'items/:id',
        title: 'Item',
        resolve: { page: pageLayout('records/stock/item-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-item-record'))
            .ItemRecordPage,
      },
      {
        path: 'stock-items',
        title: 'Stock',
        resolve: { page: pageLayout('records/stock/stock-items') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-stock-items'))
            .StockItemsPage,
      },
      {
        path: 'stock-items/:id',
        title: 'Stock item',
        resolve: { page: pageLayout('records/stock/stock-item-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-stock-item-record'))
            .StockItemRecordPage,
      },
      {
        path: 'stock-movements',
        title: 'Stock movements',
        resolve: { page: pageLayout('records/stock/stock-movements') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-stock-movements'))
            .StockMovementsPage,
      },
      {
        path: 'stock-movements/:id',
        title: 'Stock movement',
        resolve: { page: pageLayout('records/stock/stock-movement-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/stock/feature-stock-movement-record'
            )
          ).StockMovementRecordPage,
      },
      {
        path: 'storage-places',
        title: 'Storage places',
        resolve: { page: pageLayout('records/stock/storage-places') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-storage-places'))
            .StoragePlacesPage,
      },
      {
        path: 'storage-places/:id',
        title: 'Storage place',
        resolve: { page: pageLayout('records/stock/storage-place-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/stock/feature-storage-place-record'
            )
          ).StoragePlaceRecordPage,
      },
      {
        path: 'suppliers',
        title: 'Suppliers',
        resolve: { page: pageLayout('records/stock/suppliers') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-suppliers'))
            .SuppliersPage,
      },
      {
        path: 'suppliers/:id',
        title: 'Supplier',
        resolve: { page: pageLayout('records/stock/supplier-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-supplier-record'))
            .SupplierRecordPage,
      },
      {
        path: 'supplier-prices',
        title: 'Supplier prices',
        resolve: { page: pageLayout('records/stock/supplier-prices') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-supplier-prices'))
            .SupplierPricesPage,
      },
      {
        path: 'supplier-prices/:id',
        title: 'Supplier price',
        resolve: { page: pageLayout('records/stock/supplier-price-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/stock/feature-supplier-price-record'
            )
          ).SupplierPriceRecordPage,
      },
      {
        path: 'purchase-orders',
        title: 'Purchase orders',
        resolve: { page: pageLayout('records/stock/purchase-orders') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-purchase-orders'))
            .PurchaseOrdersPage,
      },
      {
        path: 'purchase-orders/:id',
        title: 'Purchase order',
        resolve: { page: pageLayout('records/stock/purchase-order-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/stock/feature-purchase-order-record'
            )
          ).PurchaseOrderRecordPage,
      },
      {
        path: 'requisitions',
        title: 'Requisitions',
        resolve: { page: pageLayout('records/stock/requisitions') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-requisitions'))
            .RequisitionsPage,
      },
      {
        path: 'requisitions/:id',
        title: 'Requisition',
        resolve: { page: pageLayout('records/stock/requisition-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/stock/feature-requisition-record'
            )
          ).RequisitionRecordPage,
      },
      {
        path: 'recalls',
        title: 'Recalls',
        resolve: { page: pageLayout('records/stock/recalls') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-recalls'))
            .RecallsPage,
      },
      {
        path: 'recalls/:id',
        title: 'Recall',
        resolve: { page: pageLayout('records/stock/recall-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-recall-record'))
            .RecallRecordPage,
      },
      {
        path: 'assets',
        title: 'Things to lend',
        resolve: { page: pageLayout('records/stock/assets') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-assets'))
            .AssetsPage,
      },
      {
        path: 'assets/:id',
        title: 'Thing to lend',
        resolve: { page: pageLayout('records/stock/asset-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/stock/feature-asset-record'))
            .AssetRecordPage,
      },
    ],
  },
];
