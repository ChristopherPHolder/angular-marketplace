import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Shipping and shops: the records of the market.
 * Only for people with `records.logistics.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.logistics.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'shipments' },
      {
        path: 'shipments',
        title: 'Deliveries',
        resolve: { page: pageLayout('records/logistics/shipments') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-shipments'))
            .ShipmentsPage,
      },
      {
        path: 'shipments/:id',
        title: 'Delivery',
        resolve: { page: pageLayout('records/logistics/shipment-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/logistics/feature-shipment-record'
            )
          ).ShipmentRecordPage,
      },
      {
        path: 'vehicles',
        title: 'Vehicles',
        resolve: { page: pageLayout('records/logistics/vehicles') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-vehicles'))
            .VehiclesPage,
      },
      {
        path: 'vehicles/:id',
        title: 'Vehicle',
        resolve: { page: pageLayout('records/logistics/vehicle-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/logistics/feature-vehicle-record'
            )
          ).VehicleRecordPage,
      },
      {
        path: 'routes',
        title: 'Rounds',
        resolve: { page: pageLayout('records/logistics/routes') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-routes'))
            .RoutesPage,
      },
      {
        path: 'routes/:id',
        title: 'Round',
        resolve: { page: pageLayout('records/logistics/route-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-route-record'))
            .RouteRecordPage,
      },
      {
        path: 'delivery-areas',
        title: 'Delivery areas',
        resolve: { page: pageLayout('records/logistics/delivery-areas') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/logistics/feature-delivery-areas'
            )
          ).DeliveryAreasPage,
      },
      {
        path: 'delivery-areas/:id',
        title: 'Delivery area',
        resolve: { page: pageLayout('records/logistics/delivery-area-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/logistics/feature-delivery-area-record'
            )
          ).DeliveryAreaRecordPage,
      },
      {
        path: 'carriers',
        title: 'Carriers',
        resolve: { page: pageLayout('records/logistics/carriers') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-carriers'))
            .CarriersPage,
      },
      {
        path: 'carriers/:id',
        title: 'Carrier',
        resolve: { page: pageLayout('records/logistics/carrier-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/logistics/feature-carrier-record'
            )
          ).CarrierRecordPage,
      },
      {
        path: 'stores',
        title: 'Stores',
        resolve: { page: pageLayout('records/logistics/stores') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-stores'))
            .StoresPage,
      },
      {
        path: 'stores/:id',
        title: 'Store',
        resolve: { page: pageLayout('records/logistics/store-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-store-record'))
            .StoreRecordPage,
      },
      {
        path: 'tills',
        title: 'Tills',
        resolve: { page: pageLayout('records/logistics/tills') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-tills'))
            .TillsPage,
      },
      {
        path: 'tills/:id',
        title: 'Till',
        resolve: { page: pageLayout('records/logistics/till-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-till-record'))
            .TillRecordPage,
      },
      {
        path: 'rentals',
        title: 'Rentals',
        resolve: { page: pageLayout('records/logistics/rentals') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-rentals'))
            .RentalsPage,
      },
      {
        path: 'rentals/:id',
        title: 'Rental',
        resolve: { page: pageLayout('records/logistics/rental-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-rental-record'))
            .RentalRecordPage,
      },
      {
        path: 'repairs',
        title: 'Repairs',
        resolve: { page: pageLayout('records/logistics/repairs') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-repairs'))
            .RepairsPage,
      },
      {
        path: 'repairs/:id',
        title: 'Repair',
        resolve: { page: pageLayout('records/logistics/repair-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/logistics/feature-repair-record'))
            .RepairRecordPage,
      },
    ],
  },
];
