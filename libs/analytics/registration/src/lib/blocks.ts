// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [],
  pages: [
    {
      name: 'analytics/health/market-health',
      label: 'Market health',
      module: 'analytics/health',
      path: 'analytics/health',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/sales/market-sales',
      label: 'Market sales',
      module: 'analytics/sales',
      path: 'analytics/sales',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/acquisition/acquisition',
      label: 'Acquisition',
      module: 'analytics/acquisition',
      path: 'analytics/acquisition',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/acquisition/acquisition-channel',
      label: 'Acquisition channel',
      module: 'analytics/acquisition',
      path: 'analytics/acquisition/acquisition-channel',
      about: 'metrics',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/funnels/funnels',
      label: 'Funnels',
      module: 'analytics/funnels',
      path: 'analytics/funnels',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/funnels/funnel',
      label: 'Funnel',
      module: 'analytics/funnels',
      path: 'analytics/funnels/funnel',
      about: 'metrics',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/search-quality/search-quality',
      label: 'Search quality',
      module: 'analytics/search-quality',
      path: 'analytics/search-quality',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/search-quality/searches-without-results',
      label: 'Searches without results',
      module: 'analytics/search-quality',
      path: 'analytics/search-quality/searches-without-results',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/supply/supply-and-demand',
      label: 'Supply and demand',
      module: 'analytics/supply',
      path: 'analytics/supply',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/cohorts/cohorts',
      label: 'Cohorts',
      module: 'analytics/cohorts',
      path: 'analytics/cohorts',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/seller-performance/seller-performance',
      label: 'Seller performance',
      module: 'analytics/seller-performance',
      path: 'analytics/seller-performance',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/widget-performance/widget-performance',
      label: 'Widget performance',
      module: 'analytics/widget-performance',
      path: 'analytics/widget-performance',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/service-quality/quality-of-service',
      label: 'Quality of service',
      module: 'analytics/service-quality',
      path: 'analytics/service-quality',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/dashboards/dashboards',
      label: 'Dashboards',
      module: 'analytics/dashboards',
      path: 'analytics/dashboards',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/dashboards/dashboard',
      label: 'Dashboard',
      module: 'analytics/dashboards',
      path: 'analytics/dashboards/dashboard',
      about: 'metrics',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'analytics/dashboards/dashboard-editor',
      label: 'Dashboard editor',
      module: 'analytics/dashboards',
      path: 'analytics/dashboards/dashboard-editor',
      kind: 'workspace',
      isForStaff: true,
    },
  ],
  widgets: [
    {
      name: 'analytics/health/metric-tile',
      label: 'Metric tile',
      module: 'analytics/health',
      isForStaff: true,
    },
    {
      name: 'analytics/health/live-activity',
      label: 'Live activity',
      module: 'analytics/health',
      isForStaff: true,
    },
    {
      name: 'analytics/sales/market-sales-chart',
      label: 'Market sales chart',
      module: 'analytics/sales',
      isForStaff: true,
    },
    {
      name: 'analytics/acquisition/channel-chart',
      label: 'Channel chart',
      module: 'analytics/acquisition',
      isForStaff: true,
    },
    {
      name: 'analytics/funnels/funnel-chart',
      label: 'Funnel chart',
      module: 'analytics/funnels',
      isForStaff: true,
    },
    {
      name: 'analytics/search-quality/zero-result-rate',
      label: 'Zero result rate',
      module: 'analytics/search-quality',
      isForStaff: true,
    },
    {
      name: 'analytics/supply/supply-gauge',
      label: 'Supply gauge',
      module: 'analytics/supply',
      isForStaff: true,
    },
    {
      name: 'analytics/cohorts/retention-grid',
      label: 'Retention grid',
      module: 'analytics/cohorts',
      isForStaff: true,
    },
    {
      name: 'analytics/seller-performance/top-sellers',
      label: 'Top sellers',
      module: 'analytics/seller-performance',
      isForStaff: true,
    },
    {
      name: 'analytics/widget-performance/widget-score',
      label: 'Widget score',
      module: 'analytics/widget-performance',
      isForStaff: true,
    },
    {
      name: 'analytics/service-quality/complaint-rate',
      label: 'Complaint rate',
      module: 'analytics/service-quality',
      isForStaff: true,
    },
    {
      name: 'analytics/dashboards/dashboard-card',
      label: 'Dashboard card',
      module: 'analytics/dashboards',
      isForStaff: true,
    },
  ],
  widgetSettings: {
    'analytics/health/metric-tile': () =>
      import('@marketplace/analytics/health/widget-metric-tile').then(
        (m) => m.metricTileSettings,
      ),
    'analytics/health/live-activity': () =>
      import('@marketplace/analytics/health/widget-live-activity').then(
        (m) => m.liveActivitySettings,
      ),
    'analytics/sales/market-sales-chart': () =>
      import('@marketplace/analytics/sales/widget-market-sales-chart').then(
        (m) => m.marketSalesChartSettings,
      ),
    'analytics/acquisition/channel-chart': () =>
      import('@marketplace/analytics/acquisition/widget-channel-chart').then(
        (m) => m.channelChartSettings,
      ),
    'analytics/funnels/funnel-chart': () =>
      import('@marketplace/analytics/funnels/widget-funnel-chart').then(
        (m) => m.funnelChartSettings,
      ),
    'analytics/search-quality/zero-result-rate': () =>
      import(
        '@marketplace/analytics/search-quality/widget-zero-result-rate'
      ).then((m) => m.zeroResultRateSettings),
    'analytics/supply/supply-gauge': () =>
      import('@marketplace/analytics/supply/widget-supply-gauge').then(
        (m) => m.supplyGaugeSettings,
      ),
    'analytics/cohorts/retention-grid': () =>
      import('@marketplace/analytics/cohorts/widget-retention-grid').then(
        (m) => m.retentionGridSettings,
      ),
    'analytics/seller-performance/top-sellers': () =>
      import(
        '@marketplace/analytics/seller-performance/widget-top-sellers'
      ).then((m) => m.topSellersSettings),
    'analytics/service-quality/complaint-rate': () =>
      import(
        '@marketplace/analytics/service-quality/widget-complaint-rate'
      ).then((m) => m.complaintRateSettings),
    'analytics/dashboards/dashboard-card': () =>
      import('@marketplace/analytics/dashboards/widget-dashboard-card').then(
        (m) => m.dashboardCardSettings,
      ),
  },
};
