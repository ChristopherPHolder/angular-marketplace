// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('warehouse/today')],
    data: { domainPermission: 'warehouse.today.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/today/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'receiving',
    canMatch: [moduleGuard('warehouse/receiving')],
    data: { domainPermission: 'warehouse.receiving.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/receiving/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'places',
    canMatch: [moduleGuard('warehouse/places')],
    data: { domainPermission: 'warehouse.places.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/places/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'stock',
    canMatch: [moduleGuard('warehouse/stock')],
    data: { domainPermission: 'warehouse.stock.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/stock/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'movements',
    canMatch: [moduleGuard('warehouse/movements')],
    data: { domainPermission: 'warehouse.movements.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/movements/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'picking',
    canMatch: [moduleGuard('warehouse/picking')],
    data: { domainPermission: 'warehouse.picking.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/picking/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'packing',
    canMatch: [moduleGuard('warehouse/packing')],
    data: { domainPermission: 'warehouse.packing.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/packing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'dispatch',
    canMatch: [moduleGuard('warehouse/dispatch')],
    data: { domainPermission: 'warehouse.dispatch.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/dispatch/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'stocktaking',
    canMatch: [moduleGuard('warehouse/stocktaking')],
    data: { domainPermission: 'warehouse.stocktaking.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/stocktaking/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'returned-goods',
    canMatch: [moduleGuard('warehouse/returned-goods')],
    data: { domainPermission: 'warehouse.returned-goods.view' },
    loadChildren: () =>
      import('@marketplace/warehouse/returned-goods/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
