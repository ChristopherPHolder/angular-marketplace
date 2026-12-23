// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('fleet/today')],
    data: { domainPermission: 'fleet.today.view' },
    loadChildren: () =>
      import('@marketplace/fleet/today/feature-shell').then((m) => m.routes),
  },
  {
    path: 'routes',
    canMatch: [moduleGuard('fleet/routes')],
    data: { domainPermission: 'fleet.routes.view' },
    loadChildren: () =>
      import('@marketplace/fleet/routes/feature-shell').then((m) => m.routes),
  },
  {
    path: 'my-tour',
    canMatch: [moduleGuard('fleet/my-tour')],
    data: { domainPermission: 'fleet.my-tour.view' },
    loadChildren: () =>
      import('@marketplace/fleet/my-tour/feature-shell').then((m) => m.routes),
  },
  {
    path: 'drivers',
    canMatch: [moduleGuard('fleet/drivers')],
    data: { domainPermission: 'fleet.drivers.view' },
    loadChildren: () =>
      import('@marketplace/fleet/drivers/feature-shell').then((m) => m.routes),
  },
  {
    path: 'vehicles',
    canMatch: [moduleGuard('fleet/vehicles')],
    data: { domainPermission: 'fleet.vehicles.view' },
    loadChildren: () =>
      import('@marketplace/fleet/vehicles/feature-shell').then((m) => m.routes),
  },
  {
    path: 'maintenance',
    canMatch: [moduleGuard('fleet/maintenance')],
    data: { domainPermission: 'fleet.maintenance.view' },
    loadChildren: () =>
      import('@marketplace/fleet/maintenance/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'delivery-areas',
    canMatch: [moduleGuard('fleet/delivery-areas')],
    data: { domainPermission: 'fleet.delivery-areas.view' },
    loadChildren: () =>
      import('@marketplace/fleet/delivery-areas/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'time-windows',
    canMatch: [moduleGuard('fleet/time-windows')],
    data: { domainPermission: 'fleet.time-windows.view' },
    loadChildren: () =>
      import('@marketplace/fleet/time-windows/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'failed-deliveries',
    canMatch: [moduleGuard('fleet/failed-deliveries')],
    data: { domainPermission: 'fleet.failed-deliveries.view' },
    loadChildren: () =>
      import('@marketplace/fleet/failed-deliveries/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'costs',
    canMatch: [moduleGuard('fleet/costs')],
    data: { domainPermission: 'fleet.costs.view' },
    loadChildren: () =>
      import('@marketplace/fleet/costs/feature-shell').then((m) => m.routes),
  },
];
