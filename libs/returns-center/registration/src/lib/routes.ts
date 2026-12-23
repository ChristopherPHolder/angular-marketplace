// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('returns-center/home')],
    data: { domainPermission: 'returns-center.home.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'policies',
    canMatch: [moduleGuard('returns-center/policies')],
    data: { domainPermission: 'returns-center.policies.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/policies/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reasons',
    canMatch: [moduleGuard('returns-center/reasons')],
    data: { domainPermission: 'returns-center.reasons.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/reasons/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'labels',
    canMatch: [moduleGuard('returns-center/labels')],
    data: { domainPermission: 'returns-center.labels.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/labels/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'receiving',
    canMatch: [moduleGuard('returns-center/receiving')],
    data: { domainPermission: 'returns-center.receiving.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/receiving/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'inspection',
    canMatch: [moduleGuard('returns-center/inspection')],
    data: { domainPermission: 'returns-center.inspection.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/inspection/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'refund-decisions',
    canMatch: [moduleGuard('returns-center/refund-decisions')],
    data: { domainPermission: 'returns-center.refund-decisions.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/refund-decisions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'exchanges',
    canMatch: [moduleGuard('returns-center/exchanges')],
    data: { domainPermission: 'returns-center.exchanges.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/exchanges/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'disposition',
    canMatch: [moduleGuard('returns-center/disposition')],
    data: { domainPermission: 'returns-center.disposition.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/disposition/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'vendor-returns',
    canMatch: [moduleGuard('returns-center/vendor-returns')],
    data: { domainPermission: 'returns-center.vendor-returns.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/vendor-returns/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'abuse-screening',
    canMatch: [moduleGuard('returns-center/abuse-screening')],
    data: { domainPermission: 'returns-center.abuse-screening.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/abuse-screening/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'drop-off',
    canMatch: [moduleGuard('returns-center/drop-off')],
    data: { domainPermission: 'returns-center.drop-off.view' },
    loadChildren: () =>
      import('@marketplace/returns-center/drop-off/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
