import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Your vans, trucks and bikes.
 * Only for people with `fleet.vehicles.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fleet/vehicles'),
      permissionGuard('fleet.vehicles.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Vehicles',
        resolve: { page: pageLayout('fleet/vehicles/vehicles') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/vehicles/feature-vehicles'))
            .VehiclesPage,
      },
      {
        path: 'vehicle/:id',
        title: 'Vehicle',
        resolve: { page: pageLayout('fleet/vehicles/vehicle') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/vehicles/feature-vehicle'))
            .VehiclePage,
      },
      {
        path: 'add-a-vehicle',
        title: 'Add a vehicle',
        resolve: { page: pageLayout('fleet/vehicles/add-a-vehicle') },
        loadComponent: async () =>
          (await import('@marketplace/fleet/vehicles/feature-add-a-vehicle'))
            .AddAVehiclePage,
      },
    ],
  },
];
