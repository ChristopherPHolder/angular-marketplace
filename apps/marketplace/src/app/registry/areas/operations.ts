// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'moderation',
    data: { domainPermission: 'operations.moderation.view' },
    loadChildren: () =>
      import('@marketplace/operations/moderation/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
