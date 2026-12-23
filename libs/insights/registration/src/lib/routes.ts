// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'summary',
    canMatch: [moduleGuard('insights/summary')],
    data: { domainPermission: 'insights.summary.view' },
    loadChildren: () =>
      import('@marketplace/insights/summary/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'visibility',
    canMatch: [moduleGuard('insights/visibility')],
    data: { domainPermission: 'insights.visibility.view' },
    loadChildren: () =>
      import('@marketplace/insights/visibility/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'search-terms',
    canMatch: [moduleGuard('insights/search-terms')],
    data: { domainPermission: 'insights.search-terms.view' },
    loadChildren: () =>
      import('@marketplace/insights/search-terms/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'traffic',
    canMatch: [moduleGuard('insights/traffic')],
    data: { domainPermission: 'insights.traffic.view' },
    loadChildren: () =>
      import('@marketplace/insights/traffic/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'engagement',
    canMatch: [moduleGuard('insights/engagement')],
    data: { domainPermission: 'insights.engagement.view' },
    loadChildren: () =>
      import('@marketplace/insights/engagement/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'conversion',
    canMatch: [moduleGuard('insights/conversion')],
    data: { domainPermission: 'insights.conversion.view' },
    loadChildren: () =>
      import('@marketplace/insights/conversion/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'revenue',
    canMatch: [moduleGuard('insights/revenue')],
    data: { domainPermission: 'insights.revenue.view' },
    loadChildren: () =>
      import('@marketplace/insights/revenue/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'customers',
    canMatch: [moduleGuard('insights/customers')],
    data: { domainPermission: 'insights.customers.view' },
    loadChildren: () =>
      import('@marketplace/insights/customers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'benchmarks',
    canMatch: [moduleGuard('insights/benchmarks')],
    data: { domainPermission: 'insights.benchmarks.view' },
    loadChildren: () =>
      import('@marketplace/insights/benchmarks/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'ad-impact',
    canMatch: [moduleGuard('insights/ad-impact')],
    data: { domainPermission: 'insights.ad-impact.view' },
    loadChildren: () =>
      import('@marketplace/insights/ad-impact/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'forecasts',
    canMatch: [moduleGuard('insights/forecasts')],
    data: { domainPermission: 'insights.forecasts.view' },
    loadChildren: () =>
      import('@marketplace/insights/forecasts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'alerts',
    canMatch: [moduleGuard('insights/alerts')],
    data: { domainPermission: 'insights.alerts.view' },
    loadChildren: () =>
      import('@marketplace/insights/alerts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'exports',
    canMatch: [moduleGuard('insights/exports')],
    data: { domainPermission: 'insights.exports.view' },
    loadChildren: () =>
      import('@marketplace/insights/exports/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
