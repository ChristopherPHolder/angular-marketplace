// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'clients',
    data: { domainPermission: 'platform.clients.view' },
    loadChildren: () =>
      import('@marketplace/platform/clients/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'packages',
    data: { domainPermission: 'platform.packages.view' },
    loadChildren: () =>
      import('@marketplace/platform/packages/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'source-catalog',
    data: { domainPermission: 'platform.source-catalog.view' },
    loadChildren: () =>
      import('@marketplace/platform/source-catalog/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'releases',
    data: { domainPermission: 'platform.releases.view' },
    loadChildren: () =>
      import('@marketplace/platform/releases/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'billing',
    data: { domainPermission: 'platform.billing.view' },
    loadChildren: () =>
      import('@marketplace/platform/billing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'incidents',
    data: { domainPermission: 'platform.incidents.view' },
    loadChildren: () =>
      import('@marketplace/platform/incidents/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
