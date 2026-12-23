import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where each thing lies.
 * Only for people with `warehouse.places.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('warehouse/places'),
      permissionGuard('warehouse.places.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Storage places',
        resolve: { page: pageLayout('warehouse/places/storage-places') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/places/feature-storage-places'))
            .StoragePlacesPage,
      },
      {
        path: 'storage-place/:id',
        title: 'Storage place',
        resolve: { page: pageLayout('warehouse/places/storage-place') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/places/feature-storage-place'))
            .StoragePlacePage,
      },
      {
        path: 'warehouse-plan',
        title: 'Warehouse plan',
        resolve: { page: pageLayout('warehouse/places/warehouse-plan') },
        loadComponent: async () =>
          (await import('@marketplace/warehouse/places/feature-warehouse-plan'))
            .WarehousePlanPage,
      },
    ],
  },
];
