// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'health/metric-tile': () =>
    import('@marketplace/analytics/health/widget-metric-tile').then(
      (m) => m.MetricTileWidget,
    ),
  'health/live-activity': () =>
    import('@marketplace/analytics/health/widget-live-activity').then(
      (m) => m.LiveActivityWidget,
    ),
  'sales/market-sales-chart': () =>
    import('@marketplace/analytics/sales/widget-market-sales-chart').then(
      (m) => m.MarketSalesChartWidget,
    ),
  'acquisition/channel-chart': () =>
    import('@marketplace/analytics/acquisition/widget-channel-chart').then(
      (m) => m.ChannelChartWidget,
    ),
  'funnels/funnel-chart': () =>
    import('@marketplace/analytics/funnels/widget-funnel-chart').then(
      (m) => m.FunnelChartWidget,
    ),
  'search-quality/zero-result-rate': () =>
    import(
      '@marketplace/analytics/search-quality/widget-zero-result-rate'
    ).then((m) => m.ZeroResultRateWidget),
  'supply/supply-gauge': () =>
    import('@marketplace/analytics/supply/widget-supply-gauge').then(
      (m) => m.SupplyGaugeWidget,
    ),
  'cohorts/retention-grid': () =>
    import('@marketplace/analytics/cohorts/widget-retention-grid').then(
      (m) => m.RetentionGridWidget,
    ),
  'seller-performance/top-sellers': () =>
    import('@marketplace/analytics/seller-performance/widget-top-sellers').then(
      (m) => m.TopSellersWidget,
    ),
  'widget-performance/widget-score': () =>
    import(
      '@marketplace/analytics/widget-performance/widget-widget-score'
    ).then((m) => m.WidgetScoreWidget),
  'service-quality/complaint-rate': () =>
    import('@marketplace/analytics/service-quality/widget-complaint-rate').then(
      (m) => m.ComplaintRateWidget,
    ),
  'dashboards/dashboard-card': () =>
    import('@marketplace/analytics/dashboards/widget-dashboard-card').then(
      (m) => m.DashboardCardWidget,
    ),
};
