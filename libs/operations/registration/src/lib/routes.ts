// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'personalisation',
    data: { domainPermission: 'operations.personalisation.view' },
    loadChildren: () =>
      import('@marketplace/operations/personalisation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'moderation',
    data: { domainPermission: 'operations.moderation.view' },
    loadChildren: () =>
      import('@marketplace/operations/moderation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reported',
    data: { domainPermission: 'operations.reported.view' },
    loadChildren: () =>
      import('@marketplace/operations/reported/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'disputes',
    data: { domainPermission: 'operations.disputes.view' },
    loadChildren: () =>
      import('@marketplace/operations/disputes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'fraud',
    data: { domainPermission: 'operations.fraud.view' },
    loadChildren: () =>
      import('@marketplace/operations/fraud/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
