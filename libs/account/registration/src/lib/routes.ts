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
  {
    path: 'privacy',
    loadChildren: () =>
      import('@marketplace/account/privacy/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'preferences',
    loadChildren: () =>
      import('@marketplace/account/preferences/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'loyalty',
    canMatch: [moduleGuard('account/loyalty')],
    loadChildren: () =>
      import('@marketplace/account/loyalty/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'verification',
    canMatch: [moduleGuard('account/verification')],
    loadChildren: () =>
      import('@marketplace/account/verification/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'organizations',
    canMatch: [moduleGuard('account/organizations')],
    loadChildren: () =>
      import('@marketplace/account/organizations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'referrals',
    canMatch: [moduleGuard('account/referrals')],
    loadChildren: () =>
      import('@marketplace/account/referrals/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
