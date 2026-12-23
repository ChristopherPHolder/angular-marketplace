import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Stock and buying: the records of the market.
 * Only for people with `records.stock.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'stock',
  entries: [
    {
      kind: 'item',
      path: 'items',
      page: 'item-record',
      label: 'Item',
      labelMany: 'Items',
    },
    {
      kind: 'stock-item',
      path: 'stock-items',
      page: 'stock-item-record',
      label: 'Stock item',
      labelMany: 'Stock',
    },
    {
      kind: 'stock-movement',
      path: 'stock-movements',
      page: 'stock-movement-record',
      label: 'Stock movement',
      labelMany: 'Stock movements',
    },
    {
      kind: 'storage-place',
      path: 'storage-places',
      page: 'storage-place-record',
      label: 'Storage place',
      labelMany: 'Storage places',
    },
    {
      kind: 'supplier',
      path: 'suppliers',
      page: 'supplier-record',
      label: 'Supplier',
      labelMany: 'Suppliers',
    },
    {
      kind: 'supplier-price',
      path: 'supplier-prices',
      page: 'supplier-price-record',
      label: 'Supplier price',
      labelMany: 'Supplier prices',
    },
    {
      kind: 'purchase-order',
      path: 'purchase-orders',
      page: 'purchase-order-record',
      label: 'Purchase order',
      labelMany: 'Purchase orders',
    },
    {
      kind: 'requisition',
      path: 'requisitions',
      page: 'requisition-record',
      label: 'Requisition',
      labelMany: 'Requisitions',
    },
    {
      kind: 'recall',
      path: 'recalls',
      page: 'recall-record',
      label: 'Recall',
      labelMany: 'Recalls',
    },
    {
      kind: 'asset',
      path: 'assets',
      page: 'asset-record',
      label: 'Thing to lend',
      labelMany: 'Things to lend',
    },
  ],
});
