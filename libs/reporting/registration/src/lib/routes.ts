// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('reporting/home')],
    data: { domainPermission: 'reporting.home.view' },
    loadChildren: () =>
      import('@marketplace/reporting/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'builder',
    canMatch: [moduleGuard('reporting/builder')],
    data: { domainPermission: 'reporting.builder.view' },
    loadChildren: () =>
      import('@marketplace/reporting/builder/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'dashboards-studio',
    canMatch: [moduleGuard('reporting/dashboards-studio')],
    data: { domainPermission: 'reporting.dashboards-studio.view' },
    loadChildren: () =>
      import('@marketplace/reporting/dashboards-studio/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'schedules',
    canMatch: [moduleGuard('reporting/schedules')],
    data: { domainPermission: 'reporting.schedules.view' },
    loadChildren: () =>
      import('@marketplace/reporting/schedules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'data-exports',
    canMatch: [moduleGuard('reporting/data-exports')],
    data: { domainPermission: 'reporting.data-exports.view' },
    loadChildren: () =>
      import('@marketplace/reporting/data-exports/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'data-sources',
    canMatch: [moduleGuard('reporting/data-sources')],
    data: { domainPermission: 'reporting.data-sources.view' },
    loadChildren: () =>
      import('@marketplace/reporting/data-sources/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'metric-definitions',
    canMatch: [moduleGuard('reporting/metric-definitions')],
    data: { domainPermission: 'reporting.metric-definitions.view' },
    loadChildren: () =>
      import('@marketplace/reporting/metric-definitions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'targets',
    canMatch: [moduleGuard('reporting/targets')],
    data: { domainPermission: 'reporting.targets.view' },
    loadChildren: () =>
      import('@marketplace/reporting/targets/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'alerts-on-data',
    canMatch: [moduleGuard('reporting/alerts-on-data')],
    data: { domainPermission: 'reporting.alerts-on-data.view' },
    loadChildren: () =>
      import('@marketplace/reporting/alerts-on-data/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'commentary',
    canMatch: [moduleGuard('reporting/commentary')],
    data: { domainPermission: 'reporting.commentary.view' },
    loadChildren: () =>
      import('@marketplace/reporting/commentary/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'statements-pack',
    canMatch: [moduleGuard('reporting/statements-pack')],
    data: { domainPermission: 'reporting.statements-pack.view' },
    loadChildren: () =>
      import('@marketplace/reporting/statements-pack/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'access-to-data',
    canMatch: [moduleGuard('reporting/access-to-data')],
    data: { domainPermission: 'reporting.access-to-data.view' },
    loadChildren: () =>
      import('@marketplace/reporting/access-to-data/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
