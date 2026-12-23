// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('repairs/today')],
    data: { domainPermission: 'repairs.today.view' },
    loadChildren: () =>
      import('@marketplace/repairs/today/feature-shell').then((m) => m.routes),
  },
  {
    path: 'intake',
    canMatch: [moduleGuard('repairs/intake')],
    data: { domainPermission: 'repairs.intake.view' },
    loadChildren: () =>
      import('@marketplace/repairs/intake/feature-shell').then((m) => m.routes),
  },
  {
    path: 'grading',
    canMatch: [moduleGuard('repairs/grading')],
    data: { domainPermission: 'repairs.grading.view' },
    loadChildren: () =>
      import('@marketplace/repairs/grading/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'jobs',
    canMatch: [moduleGuard('repairs/jobs')],
    data: { domainPermission: 'repairs.jobs.view' },
    loadChildren: () =>
      import('@marketplace/repairs/jobs/feature-shell').then((m) => m.routes),
  },
  {
    path: 'estimates',
    canMatch: [moduleGuard('repairs/estimates')],
    data: { domainPermission: 'repairs.estimates.view' },
    loadChildren: () =>
      import('@marketplace/repairs/estimates/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'spare-parts',
    canMatch: [moduleGuard('repairs/spare-parts')],
    data: { domainPermission: 'repairs.spare-parts.view' },
    loadChildren: () =>
      import('@marketplace/repairs/spare-parts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'final-checks',
    canMatch: [moduleGuard('repairs/final-checks')],
    data: { domainPermission: 'repairs.final-checks.view' },
    loadChildren: () =>
      import('@marketplace/repairs/final-checks/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'resale',
    canMatch: [moduleGuard('repairs/resale')],
    data: { domainPermission: 'repairs.resale.view' },
    loadChildren: () =>
      import('@marketplace/repairs/resale/feature-shell').then((m) => m.routes),
  },
  {
    path: 'trade-in',
    canMatch: [moduleGuard('repairs/trade-in')],
    loadChildren: () =>
      import('@marketplace/repairs/trade-in/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'recycling',
    canMatch: [moduleGuard('repairs/recycling')],
    data: { domainPermission: 'repairs.recycling.view' },
    loadChildren: () =>
      import('@marketplace/repairs/recycling/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
