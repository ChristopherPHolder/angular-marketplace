// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const analyticsArea: AreaRegistration = {
  path: 'analytics',
  isForStaff: true,
  domains: [
    'health',
    'sales',
    'acquisition',
    'funnels',
    'search-quality',
    'supply',
    'cohorts',
    'seller-performance',
    'widget-performance',
    'service-quality',
    'dashboards',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'analytics',
    {
      health: ['metric-tile', 'live-activity'],
      sales: ['market-sales-chart'],
      acquisition: ['channel-chart'],
      funnels: ['funnel-chart'],
      'search-quality': ['zero-result-rate'],
      supply: ['supply-gauge'],
      cohorts: ['retention-grid'],
      'seller-performance': ['top-sellers'],
      'widget-performance': ['widget-score'],
      'service-quality': ['complaint-rate'],
      dashboards: ['dashboard-card'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
