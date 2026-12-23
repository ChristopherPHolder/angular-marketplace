// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('quality/home')],
    data: { domainPermission: 'quality.home.view' },
    loadChildren: () =>
      import('@marketplace/quality/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'inspection-plans',
    canMatch: [moduleGuard('quality/inspection-plans')],
    data: { domainPermission: 'quality.inspection-plans.view' },
    loadChildren: () =>
      import('@marketplace/quality/inspection-plans/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'incoming',
    canMatch: [moduleGuard('quality/incoming')],
    data: { domainPermission: 'quality.incoming.view' },
    loadChildren: () =>
      import('@marketplace/quality/incoming/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'nonconformities',
    canMatch: [moduleGuard('quality/nonconformities')],
    data: { domainPermission: 'quality.nonconformities.view' },
    loadChildren: () =>
      import('@marketplace/quality/nonconformities/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'corrective-actions',
    canMatch: [moduleGuard('quality/corrective-actions')],
    data: { domainPermission: 'quality.corrective-actions.view' },
    loadChildren: () =>
      import('@marketplace/quality/corrective-actions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'audits-supplier',
    canMatch: [moduleGuard('quality/audits-supplier')],
    data: { domainPermission: 'quality.audits-supplier.view' },
    loadChildren: () =>
      import('@marketplace/quality/audits-supplier/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'lab-tests',
    canMatch: [moduleGuard('quality/lab-tests')],
    data: { domainPermission: 'quality.lab-tests.view' },
    loadChildren: () =>
      import('@marketplace/quality/lab-tests/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'standards',
    canMatch: [moduleGuard('quality/standards')],
    data: { domainPermission: 'quality.standards.view' },
    loadChildren: () =>
      import('@marketplace/quality/standards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'complaint-analysis',
    canMatch: [moduleGuard('quality/complaint-analysis')],
    data: { domainPermission: 'quality.complaint-analysis.view' },
    loadChildren: () =>
      import('@marketplace/quality/complaint-analysis/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'batch-tracing',
    canMatch: [moduleGuard('quality/batch-tracing')],
    data: { domainPermission: 'quality.batch-tracing.view' },
    loadChildren: () =>
      import('@marketplace/quality/batch-tracing/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'authentication-lab',
    canMatch: [moduleGuard('quality/authentication-lab')],
    data: { domainPermission: 'quality.authentication-lab.view' },
    loadChildren: () =>
      import('@marketplace/quality/authentication-lab/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'photo-standards',
    canMatch: [moduleGuard('quality/photo-standards')],
    data: { domainPermission: 'quality.photo-standards.view' },
    loadChildren: () =>
      import('@marketplace/quality/photo-standards/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
