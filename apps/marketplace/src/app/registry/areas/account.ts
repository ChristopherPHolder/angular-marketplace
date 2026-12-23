// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'access',
    loadChildren: () =>
      import('@marketplace/account/access/feature-shell').then((m) => m.routes),
  },
  {
    path: 'profile',
    loadChildren: () =>
      import('@marketplace/account/profile/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'addresses',
    canMatch: [moduleGuard('account/addresses')],
    loadChildren: () =>
      import('@marketplace/account/addresses/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'security',
    loadChildren: () =>
      import('@marketplace/account/security/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
