// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';

export const domains: Routes = [
  {
    path: 'health',
    data: { domainPermission: 'analytics.health.view' },
    loadChildren: () =>
      import('@marketplace/analytics/health/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sales',
    data: { domainPermission: 'analytics.sales.view' },
    loadChildren: () =>
      import('@marketplace/analytics/sales/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'acquisition',
    data: { domainPermission: 'analytics.acquisition.view' },
    loadChildren: () =>
      import('@marketplace/analytics/acquisition/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'funnels',
    data: { domainPermission: 'analytics.funnels.view' },
    loadChildren: () =>
      import('@marketplace/analytics/funnels/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'search-quality',
    data: { domainPermission: 'analytics.search-quality.view' },
    loadChildren: () =>
      import('@marketplace/analytics/search-quality/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supply',
    data: { domainPermission: 'analytics.supply.view' },
    loadChildren: () =>
      import('@marketplace/analytics/supply/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'cohorts',
    data: { domainPermission: 'analytics.cohorts.view' },
    loadChildren: () =>
      import('@marketplace/analytics/cohorts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seller-performance',
    data: { domainPermission: 'analytics.seller-performance.view' },
    loadChildren: () =>
      import('@marketplace/analytics/seller-performance/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'widget-performance',
    data: { domainPermission: 'analytics.widget-performance.view' },
    loadChildren: () =>
      import('@marketplace/analytics/widget-performance/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'service-quality',
    data: { domainPermission: 'analytics.service-quality.view' },
    loadChildren: () =>
      import('@marketplace/analytics/service-quality/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'dashboards',
    data: { domainPermission: 'analytics.dashboards.view' },
    loadChildren: () =>
      import('@marketplace/analytics/dashboards/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
