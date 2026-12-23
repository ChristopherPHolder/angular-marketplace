// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'summary/performance-score': () =>
    import('@marketplace/insights/summary/widget-performance-score').then(
      (m) => m.PerformanceScoreWidget,
    ),
  'summary/what-changed': () =>
    import('@marketplace/insights/summary/widget-what-changed').then(
      (m) => m.WhatChangedWidget,
    ),
  'visibility/impressions-chart': () =>
    import('@marketplace/insights/visibility/widget-impressions-chart').then(
      (m) => m.ImpressionsChartWidget,
    ),
  'visibility/search-position': () =>
    import('@marketplace/insights/visibility/widget-search-position').then(
      (m) => m.SearchPositionWidget,
    ),
  'visibility/visibility-tips': () =>
    import('@marketplace/insights/visibility/widget-visibility-tips').then(
      (m) => m.VisibilityTipsWidget,
    ),
  'search-terms/top-search-terms': () =>
    import('@marketplace/insights/search-terms/widget-top-search-terms').then(
      (m) => m.TopSearchTermsWidget,
    ),
  'search-terms/missed-searches': () =>
    import('@marketplace/insights/search-terms/widget-missed-searches').then(
      (m) => m.MissedSearchesWidget,
    ),
  'traffic/views-chart': () =>
    import('@marketplace/insights/traffic/widget-views-chart').then(
      (m) => m.ViewsChartWidget,
    ),
  'engagement/favourites-trend': () =>
    import('@marketplace/insights/engagement/widget-favourites-trend').then(
      (m) => m.FavouritesTrendWidget,
    ),
  'conversion/conversion-chart': () =>
    import('@marketplace/insights/conversion/widget-conversion-chart').then(
      (m) => m.ConversionChartWidget,
    ),
  'revenue/revenue-chart': () =>
    import('@marketplace/insights/revenue/widget-revenue-chart').then(
      (m) => m.RevenueChartWidget,
    ),
  'revenue/best-sellers': () =>
    import('@marketplace/insights/revenue/widget-best-sellers').then(
      (m) => m.BestSellersWidget,
    ),
  'customers/buyer-map': () =>
    import('@marketplace/insights/customers/widget-buyer-map').then(
      (m) => m.BuyerMapWidget,
    ),
  'benchmarks/benchmark-card': () =>
    import('@marketplace/insights/benchmarks/widget-benchmark-card').then(
      (m) => m.BenchmarkCardWidget,
    ),
  'ad-impact/ad-contribution': () =>
    import('@marketplace/insights/ad-impact/widget-ad-contribution').then(
      (m) => m.AdContributionWidget,
    ),
  'forecasts/demand-chart': () =>
    import('@marketplace/insights/forecasts/widget-demand-chart').then(
      (m) => m.DemandChartWidget,
    ),
  'alerts/latest-insight-alerts': () =>
    import('@marketplace/insights/alerts/widget-latest-insight-alerts').then(
      (m) => m.LatestInsightAlertsWidget,
    ),
};
