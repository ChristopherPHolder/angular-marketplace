import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Shipping and shops: the records of the market.
 * Only for people with `records.logistics.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'logistics',
  entries: [
    {
      kind: 'shipment',
      path: 'shipments',
      page: 'shipment-record',
      label: 'Delivery',
      labelMany: 'Deliveries',
    },
    {
      kind: 'vehicle',
      path: 'vehicles',
      page: 'vehicle-record',
      label: 'Vehicle',
      labelMany: 'Vehicles',
    },
    {
      kind: 'route',
      path: 'routes',
      page: 'route-record',
      label: 'Round',
      labelMany: 'Rounds',
    },
    {
      kind: 'delivery-area',
      path: 'delivery-areas',
      page: 'delivery-area-record',
      label: 'Delivery area',
      labelMany: 'Delivery areas',
    },
    {
      kind: 'carrier',
      path: 'carriers',
      page: 'carrier-record',
      label: 'Carrier',
      labelMany: 'Carriers',
    },
    {
      kind: 'store',
      path: 'stores',
      page: 'store-record',
      label: 'Store',
      labelMany: 'Stores',
    },
    {
      kind: 'till',
      path: 'tills',
      page: 'till-record',
      label: 'Till',
      labelMany: 'Tills',
    },
    {
      kind: 'rental',
      path: 'rentals',
      page: 'rental-record',
      label: 'Rental',
      labelMany: 'Rentals',
    },
    {
      kind: 'repair',
      path: 'repairs',
      page: 'repair-record',
      label: 'Repair',
      labelMany: 'Repairs',
    },
  ],
});
