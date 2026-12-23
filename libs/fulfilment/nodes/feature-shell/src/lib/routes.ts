import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Warehouses and shops that send parcels.
 * Only for people with `fulfilment.nodes.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/nodes'),
      permissionGuard('fulfilment.nodes.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Fulfilment locations',
        resolve: { page: pageLayout('fulfilment/nodes/fulfilment-locations') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/nodes/feature-fulfilment-locations'
            )
          ).FulfilmentLocationsPage,
      },
      {
        path: 'fulfilment-location/:id',
        title: 'Fulfilment location',
        resolve: { page: pageLayout('fulfilment/nodes/fulfilment-location') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/nodes/feature-fulfilment-location'
            )
          ).FulfilmentLocationPage,
      },
      {
        path: 'add-a-location',
        title: 'Add a location',
        resolve: { page: pageLayout('fulfilment/nodes/add-a-location') },
        loadComponent: async () =>
          (await import('@marketplace/fulfilment/nodes/feature-add-a-location'))
            .AddALocationPage,
      },
      {
        path: 'location-capacity',
        title: 'Location capacity',
        resolve: { page: pageLayout('fulfilment/nodes/location-capacity') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/nodes/feature-location-capacity'
            )
          ).LocationCapacityPage,
      },
      {
        path: 'pause-a-location',
        title: 'Pause a location',
        resolve: { page: pageLayout('fulfilment/nodes/pause-a-location') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/nodes/feature-pause-a-location'
            )
          ).PauseALocationPage,
      },
    ],
  },
];
