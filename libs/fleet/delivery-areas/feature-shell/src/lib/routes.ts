import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where you deliver yourself.
 * Only for people with `fleet.delivery-areas.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fleet/delivery-areas'),
      permissionGuard('fleet.delivery-areas.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Delivery areas',
        resolve: { page: pageLayout('fleet/delivery-areas/delivery-areas') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fleet/delivery-areas/feature-delivery-areas'
            )
          ).DeliveryAreasPage,
      },
      {
        path: 'delivery-area/:id',
        title: 'Delivery area',
        resolve: { page: pageLayout('fleet/delivery-areas/delivery-area') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fleet/delivery-areas/feature-delivery-area'
            )
          ).DeliveryAreaPage,
      },
      {
        path: 'draw-a-delivery-area',
        title: 'Draw a delivery area',
        resolve: {
          page: pageLayout('fleet/delivery-areas/draw-a-delivery-area'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fleet/delivery-areas/feature-draw-a-delivery-area'
            )
          ).DrawADeliveryAreaPage,
      },
    ],
  },
];
