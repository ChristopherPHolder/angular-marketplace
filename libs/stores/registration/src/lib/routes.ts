// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('stores/today')],
    data: { domainPermission: 'stores.today.view' },
    loadChildren: () =>
      import('@marketplace/stores/today/feature-shell').then((m) => m.routes),
  },
  {
    path: 'directory',
    canMatch: [moduleGuard('stores/directory')],
    data: { domainPermission: 'stores.directory.view' },
    loadChildren: () =>
      import('@marketplace/stores/directory/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'counter',
    canMatch: [moduleGuard('stores/counter')],
    data: { domainPermission: 'stores.counter.view' },
    loadChildren: () =>
      import('@marketplace/stores/counter/feature-shell').then((m) => m.routes),
  },
  {
    path: 'tills',
    canMatch: [moduleGuard('stores/tills')],
    data: { domainPermission: 'stores.tills.view' },
    loadChildren: () =>
      import('@marketplace/stores/tills/feature-shell').then((m) => m.routes),
  },
  {
    path: 'pickup-desk',
    canMatch: [moduleGuard('stores/pickup-desk')],
    data: { domainPermission: 'stores.pickup-desk.view' },
    loadChildren: () =>
      import('@marketplace/stores/pickup-desk/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'counter-returns',
    canMatch: [moduleGuard('stores/counter-returns')],
    data: { domainPermission: 'stores.counter-returns.view' },
    loadChildren: () =>
      import('@marketplace/stores/counter-returns/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'store-stock',
    canMatch: [moduleGuard('stores/store-stock')],
    data: { domainPermission: 'stores.store-stock.view' },
    loadChildren: () =>
      import('@marketplace/stores/store-stock/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'appointments',
    canMatch: [moduleGuard('stores/appointments')],
    data: { domainPermission: 'stores.appointments.view' },
    loadChildren: () =>
      import('@marketplace/stores/appointments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'price-tags',
    canMatch: [moduleGuard('stores/price-tags')],
    data: { domainPermission: 'stores.price-tags.view' },
    loadChildren: () =>
      import('@marketplace/stores/price-tags/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'comparison',
    canMatch: [moduleGuard('stores/comparison')],
    data: { domainPermission: 'stores.comparison.view' },
    loadChildren: () =>
      import('@marketplace/stores/comparison/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
