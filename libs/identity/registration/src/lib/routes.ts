// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('identity/home')],
    data: { domainPermission: 'identity.home.view' },
    loadChildren: () =>
      import('@marketplace/identity/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'single-sign-on',
    canMatch: [moduleGuard('identity/single-sign-on')],
    data: { domainPermission: 'identity.single-sign-on.view' },
    loadChildren: () =>
      import('@marketplace/identity/single-sign-on/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'provisioning',
    canMatch: [moduleGuard('identity/provisioning')],
    data: { domainPermission: 'identity.provisioning.view' },
    loadChildren: () =>
      import('@marketplace/identity/provisioning/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'role-catalog',
    canMatch: [moduleGuard('identity/role-catalog')],
    data: { domainPermission: 'identity.role-catalog.view' },
    loadChildren: () =>
      import('@marketplace/identity/role-catalog/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'access-requests',
    canMatch: [moduleGuard('identity/access-requests')],
    data: { domainPermission: 'identity.access-requests.view' },
    loadChildren: () =>
      import('@marketplace/identity/access-requests/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'access-reviews',
    canMatch: [moduleGuard('identity/access-reviews')],
    data: { domainPermission: 'identity.access-reviews.view' },
    loadChildren: () =>
      import('@marketplace/identity/access-reviews/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'separation-of-duties',
    canMatch: [moduleGuard('identity/separation-of-duties')],
    data: { domainPermission: 'identity.separation-of-duties.view' },
    loadChildren: () =>
      import('@marketplace/identity/separation-of-duties/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sessions',
    canMatch: [moduleGuard('identity/sessions')],
    data: { domainPermission: 'identity.sessions.view' },
    loadChildren: () =>
      import('@marketplace/identity/sessions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'authentication-policy',
    canMatch: [moduleGuard('identity/authentication-policy')],
    data: { domainPermission: 'identity.authentication-policy.view' },
    loadChildren: () =>
      import('@marketplace/identity/authentication-policy/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'service-accounts',
    canMatch: [moduleGuard('identity/service-accounts')],
    data: { domainPermission: 'identity.service-accounts.view' },
    loadChildren: () =>
      import('@marketplace/identity/service-accounts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'delegated-admin',
    canMatch: [moduleGuard('identity/delegated-admin')],
    data: { domainPermission: 'identity.delegated-admin.view' },
    loadChildren: () =>
      import('@marketplace/identity/delegated-admin/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'activity-trail',
    canMatch: [moduleGuard('identity/activity-trail')],
    data: { domainPermission: 'identity.activity-trail.view' },
    loadChildren: () =>
      import('@marketplace/identity/activity-trail/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
