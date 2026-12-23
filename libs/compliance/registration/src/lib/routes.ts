// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('compliance/today')],
    data: { domainPermission: 'compliance.today.view' },
    loadChildren: () =>
      import('@marketplace/compliance/today/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'recalls',
    canMatch: [moduleGuard('compliance/recalls')],
    data: { domainPermission: 'compliance.recalls.view' },
    loadChildren: () =>
      import('@marketplace/compliance/recalls/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'privacy-requests',
    canMatch: [moduleGuard('compliance/privacy-requests')],
    data: { domainPermission: 'compliance.privacy-requests.view' },
    loadChildren: () =>
      import('@marketplace/compliance/privacy-requests/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'records',
    canMatch: [moduleGuard('compliance/records')],
    data: { domainPermission: 'compliance.records.view' },
    loadChildren: () =>
      import('@marketplace/compliance/records/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'retention',
    canMatch: [moduleGuard('compliance/retention')],
    data: { domainPermission: 'compliance.retention.view' },
    loadChildren: () =>
      import('@marketplace/compliance/retention/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'product-safety',
    canMatch: [moduleGuard('compliance/product-safety')],
    data: { domainPermission: 'compliance.product-safety.view' },
    loadChildren: () =>
      import('@marketplace/compliance/product-safety/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'name-checks',
    canMatch: [moduleGuard('compliance/name-checks')],
    data: { domainPermission: 'compliance.name-checks.view' },
    loadChildren: () =>
      import('@marketplace/compliance/name-checks/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'data-incidents',
    canMatch: [moduleGuard('compliance/data-incidents')],
    data: { domainPermission: 'compliance.data-incidents.view' },
    loadChildren: () =>
      import('@marketplace/compliance/data-incidents/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'policies',
    canMatch: [moduleGuard('compliance/policies')],
    data: { domainPermission: 'compliance.policies.view' },
    loadChildren: () =>
      import('@marketplace/compliance/policies/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'audits',
    canMatch: [moduleGuard('compliance/audits')],
    data: { domainPermission: 'compliance.audits.view' },
    loadChildren: () =>
      import('@marketplace/compliance/audits/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
