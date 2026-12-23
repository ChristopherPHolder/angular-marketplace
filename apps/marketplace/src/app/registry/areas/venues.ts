// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'events',
    canMatch: [moduleGuard('venues/events')],
    data: { domainPermission: 'venues.events.view' },
    loadChildren: () =>
      import('@marketplace/venues/events/feature-shell').then((m) => m.routes),
  },
  {
    path: 'halls',
    canMatch: [moduleGuard('venues/halls')],
    data: { domainPermission: 'venues.halls.view' },
    loadChildren: () =>
      import('@marketplace/venues/halls/feature-shell').then((m) => m.routes),
  },
];
