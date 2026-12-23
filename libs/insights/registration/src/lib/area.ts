// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const insightsArea: AreaRegistration = {
  path: 'insights',
  isForStaff: false,
  domains: [
    'summary',
    'visibility',
    'search-terms',
    'traffic',
    'engagement',
    'conversion',
    'revenue',
    'customers',
    'benchmarks',
    'ad-impact',
    'forecasts',
    'alerts',
    'exports',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'insights',
    {
      summary: ['performance-score', 'what-changed'],
      visibility: ['impressions-chart', 'search-position', 'visibility-tips'],
      'search-terms': ['top-search-terms', 'missed-searches'],
      traffic: ['views-chart'],
      engagement: ['favourites-trend'],
      conversion: ['conversion-chart'],
      revenue: ['revenue-chart', 'best-sellers'],
      customers: ['buyer-map'],
      benchmarks: ['benchmark-card'],
      'ad-impact': ['ad-contribution'],
      forecasts: ['demand-chart'],
      alerts: ['latest-insight-alerts'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
