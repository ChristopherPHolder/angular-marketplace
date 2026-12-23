// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('organization/home')],
    loadChildren: () =>
      import('@marketplace/organization/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'units',
    canMatch: [moduleGuard('organization/units')],
    loadChildren: () =>
      import('@marketplace/organization/units/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'members',
    canMatch: [moduleGuard('organization/members')],
    loadChildren: () =>
      import('@marketplace/organization/members/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'roles',
    canMatch: [moduleGuard('organization/roles')],
    loadChildren: () =>
      import('@marketplace/organization/roles/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'approval-rules',
    canMatch: [moduleGuard('organization/approval-rules')],
    loadChildren: () =>
      import('@marketplace/organization/approval-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'spending-limits',
    canMatch: [moduleGuard('organization/spending-limits')],
    loadChildren: () =>
      import('@marketplace/organization/spending-limits/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'delegations',
    canMatch: [moduleGuard('organization/delegations')],
    loadChildren: () =>
      import('@marketplace/organization/delegations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'payment-terms',
    canMatch: [moduleGuard('organization/payment-terms')],
    loadChildren: () =>
      import('@marketplace/organization/payment-terms/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'tax-exemptions',
    canMatch: [moduleGuard('organization/tax-exemptions')],
    loadChildren: () =>
      import('@marketplace/organization/tax-exemptions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'account-contacts',
    canMatch: [moduleGuard('organization/account-contacts')],
    loadChildren: () =>
      import('@marketplace/organization/account-contacts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'standing-instructions',
    canMatch: [moduleGuard('organization/standing-instructions')],
    loadChildren: () =>
      import(
        '@marketplace/organization/standing-instructions/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'account-documents',
    canMatch: [moduleGuard('organization/account-documents')],
    loadChildren: () =>
      import('@marketplace/organization/account-documents/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
