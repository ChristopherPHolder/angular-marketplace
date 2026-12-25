// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'insights/summary',
      label: 'Summary',
      area: 'insights',
      about: 'How a seller is doing, in one page.',
      uses: ['insights/visibility', 'insights/traffic', 'insights/revenue'],
    },
    {
      name: 'insights/visibility',
      label: 'Visibility',
      area: 'insights',
      about: 'How often listings are seen.',
    },
    {
      name: 'insights/search-terms',
      label: 'Search terms',
      area: 'insights',
      about: 'What people typed before they came.',
      uses: ['insights/visibility'],
    },
    {
      name: 'insights/traffic',
      label: 'Traffic',
      area: 'insights',
      about: 'Who comes by.',
    },
    {
      name: 'insights/engagement',
      label: 'Engagement',
      area: 'insights',
      about: 'What people do on a listing.',
    },
    {
      name: 'insights/conversion',
      label: 'Conversion',
      area: 'insights',
      about: 'How many visitors buy.',
      uses: ['insights/traffic'],
    },
    {
      name: 'insights/revenue',
      label: 'Revenue',
      area: 'insights',
      about: 'What comes in.',
    },
    {
      name: 'insights/customers',
      label: 'Customers',
      area: 'insights',
      about: 'Who buys.',
    },
    {
      name: 'insights/benchmarks',
      label: 'Benchmarks',
      area: 'insights',
      about: 'How a seller compares.',
      uses: ['insights/visibility', 'insights/revenue'],
    },
    {
      name: 'insights/ad-impact',
      label: 'Ad impact',
      area: 'insights',
      about: 'What ads bring.',
      uses: ['insights/visibility', 'insights/conversion'],
    },
    {
      name: 'insights/forecasts',
      label: 'Forecasts',
      area: 'insights',
      about: 'What people will want next.',
      uses: ['insights/revenue'],
    },
    {
      name: 'insights/alerts',
      label: 'Alerts',
      area: 'insights',
      about: 'Being told when a number moves.',
      uses: ['insights/visibility', 'insights/traffic'],
    },
    {
      name: 'insights/exports',
      label: 'Exports',
      area: 'insights',
      about: 'Numbers to take away.',
    },
  ],
  pages: [
    {
      name: 'insights/summary/insights-home',
      label: 'Insights home',
      module: 'insights/summary',
      path: 'insights/summary',
      kind: 'workspace',
    },
    {
      name: 'insights/visibility/visibility',
      label: 'Visibility',
      module: 'insights/visibility',
      path: 'insights/visibility',
      kind: 'workspace',
    },
    {
      name: 'insights/visibility/listing-visibility',
      label: 'Listing visibility',
      module: 'insights/visibility',
      path: 'insights/visibility/listing-visibility',
      about: 'listings',
      kind: 'workspace',
    },
    {
      name: 'insights/search-terms/search-terms',
      label: 'Search terms',
      module: 'insights/search-terms',
      path: 'insights/search-terms',
      kind: 'workspace',
    },
    {
      name: 'insights/search-terms/search-term',
      label: 'Search term',
      module: 'insights/search-terms',
      path: 'insights/search-terms/search-term',
      about: 'metrics',
      kind: 'workspace',
    },
    {
      name: 'insights/traffic/traffic',
      label: 'Traffic',
      module: 'insights/traffic',
      path: 'insights/traffic',
      kind: 'workspace',
    },
    {
      name: 'insights/traffic/traffic-sources',
      label: 'Traffic sources',
      module: 'insights/traffic',
      path: 'insights/traffic/traffic-sources',
      kind: 'workspace',
    },
    {
      name: 'insights/engagement/engagement',
      label: 'Engagement',
      module: 'insights/engagement',
      path: 'insights/engagement',
      kind: 'workspace',
    },
    {
      name: 'insights/conversion/sales-funnel',
      label: 'Sales funnel',
      module: 'insights/conversion',
      path: 'insights/conversion',
      kind: 'workspace',
    },
    {
      name: 'insights/conversion/drop-off',
      label: 'Drop off',
      module: 'insights/conversion',
      path: 'insights/conversion/drop-off',
      kind: 'workspace',
    },
    {
      name: 'insights/revenue/revenue',
      label: 'Revenue',
      module: 'insights/revenue',
      path: 'insights/revenue',
      kind: 'workspace',
    },
    {
      name: 'insights/revenue/revenue-by-listing',
      label: 'Revenue by listing',
      module: 'insights/revenue',
      path: 'insights/revenue/revenue-by-listing',
      kind: 'workspace',
    },
    {
      name: 'insights/customers/customers',
      label: 'Customers',
      module: 'insights/customers',
      path: 'insights/customers',
      kind: 'workspace',
    },
    {
      name: 'insights/customers/repeat-buyers',
      label: 'Repeat buyers',
      module: 'insights/customers',
      path: 'insights/customers/repeat-buyers',
      kind: 'workspace',
    },
    {
      name: 'insights/benchmarks/compare-with-similar-sellers',
      label: 'Compare with similar sellers',
      module: 'insights/benchmarks',
      path: 'insights/benchmarks',
      kind: 'workspace',
    },
    {
      name: 'insights/benchmarks/price-position',
      label: 'Price position',
      module: 'insights/benchmarks',
      path: 'insights/benchmarks/price-position',
      kind: 'workspace',
    },
    {
      name: 'insights/ad-impact/ad-impact',
      label: 'Ad impact',
      module: 'insights/ad-impact',
      path: 'insights/ad-impact',
      kind: 'workspace',
    },
    {
      name: 'insights/forecasts/demand-forecast',
      label: 'Demand forecast',
      module: 'insights/forecasts',
      path: 'insights/forecasts',
      kind: 'workspace',
    },
    {
      name: 'insights/alerts/insight-alerts',
      label: 'Insight alerts',
      module: 'insights/alerts',
      path: 'insights/alerts',
      kind: 'workspace',
    },
    {
      name: 'insights/alerts/create-an-alert',
      label: 'Create an alert',
      module: 'insights/alerts',
      path: 'insights/alerts/create-an-alert',
      kind: 'workspace',
    },
    {
      name: 'insights/exports/exports',
      label: 'Exports',
      module: 'insights/exports',
      path: 'insights/exports',
      kind: 'workspace',
    },
    {
      name: 'insights/exports/scheduled-exports',
      label: 'Scheduled exports',
      module: 'insights/exports',
      path: 'insights/exports/scheduled-exports',
      kind: 'workspace',
    },
  ],
  widgets: [
    {
      name: 'insights/summary/performance-score',
      label: 'Performance score',
      module: 'insights/summary',
    },
    {
      name: 'insights/summary/what-changed',
      label: 'What changed',
      module: 'insights/summary',
    },
    {
      name: 'insights/visibility/impressions-chart',
      label: 'Impressions chart',
      module: 'insights/visibility',
    },
    {
      name: 'insights/visibility/search-position',
      label: 'Search position',
      module: 'insights/visibility',
    },
    {
      name: 'insights/visibility/visibility-tips',
      label: 'Visibility tips',
      module: 'insights/visibility',
      like: 'blocks/text/topics',
    },
    {
      name: 'insights/search-terms/top-search-terms',
      label: 'Top search terms',
      module: 'insights/search-terms',
    },
    {
      name: 'insights/search-terms/missed-searches',
      label: 'Missed searches',
      module: 'insights/search-terms',
    },
    {
      name: 'insights/traffic/views-chart',
      label: 'Views chart',
      module: 'insights/traffic',
    },
    {
      name: 'insights/engagement/favourites-trend',
      label: 'Favourites trend',
      module: 'insights/engagement',
    },
    {
      name: 'insights/conversion/conversion-chart',
      label: 'Conversion chart',
      module: 'insights/conversion',
    },
    {
      name: 'insights/revenue/revenue-chart',
      label: 'Revenue chart',
      module: 'insights/revenue',
    },
    {
      name: 'insights/revenue/best-sellers',
      label: 'Best sellers',
      module: 'insights/revenue',
    },
    {
      name: 'insights/customers/buyer-map',
      label: 'Buyer map',
      module: 'insights/customers',
    },
    {
      name: 'insights/benchmarks/benchmark-card',
      label: 'Benchmark card',
      module: 'insights/benchmarks',
    },
    {
      name: 'insights/ad-impact/ad-contribution',
      label: 'Ad contribution',
      module: 'insights/ad-impact',
    },
    {
      name: 'insights/forecasts/demand-chart',
      label: 'Demand chart',
      module: 'insights/forecasts',
    },
    {
      name: 'insights/alerts/latest-insight-alerts',
      label: 'Latest insight alerts',
      module: 'insights/alerts',
      like: 'records/explorer/record-list',
    },
  ],
  widgetSettings: {
    'insights/summary/performance-score': () =>
      import('@marketplace/insights/summary/widget-performance-score').then(
        (m) => m.performanceScoreSettings,
      ),
    'insights/summary/what-changed': () =>
      import('@marketplace/insights/summary/widget-what-changed').then(
        (m) => m.whatChangedSettings,
      ),
    'insights/visibility/impressions-chart': () =>
      import('@marketplace/insights/visibility/widget-impressions-chart').then(
        (m) => m.impressionsChartSettings,
      ),
    'insights/visibility/search-position': () =>
      import('@marketplace/insights/visibility/widget-search-position').then(
        (m) => m.searchPositionSettings,
      ),
    'insights/search-terms/top-search-terms': () =>
      import('@marketplace/insights/search-terms/widget-top-search-terms').then(
        (m) => m.topSearchTermsSettings,
      ),
    'insights/search-terms/missed-searches': () =>
      import('@marketplace/insights/search-terms/widget-missed-searches').then(
        (m) => m.missedSearchesSettings,
      ),
    'insights/traffic/views-chart': () =>
      import('@marketplace/insights/traffic/widget-views-chart').then(
        (m) => m.viewsChartSettings,
      ),
    'insights/engagement/favourites-trend': () =>
      import('@marketplace/insights/engagement/widget-favourites-trend').then(
        (m) => m.favouritesTrendSettings,
      ),
    'insights/conversion/conversion-chart': () =>
      import('@marketplace/insights/conversion/widget-conversion-chart').then(
        (m) => m.conversionChartSettings,
      ),
    'insights/revenue/revenue-chart': () =>
      import('@marketplace/insights/revenue/widget-revenue-chart').then(
        (m) => m.revenueChartSettings,
      ),
    'insights/revenue/best-sellers': () =>
      import('@marketplace/insights/revenue/widget-best-sellers').then(
        (m) => m.bestSellersSettings,
      ),
    'insights/customers/buyer-map': () =>
      import('@marketplace/insights/customers/widget-buyer-map').then(
        (m) => m.buyerMapSettings,
      ),
    'insights/benchmarks/benchmark-card': () =>
      import('@marketplace/insights/benchmarks/widget-benchmark-card').then(
        (m) => m.benchmarkCardSettings,
      ),
    'insights/ad-impact/ad-contribution': () =>
      import('@marketplace/insights/ad-impact/widget-ad-contribution').then(
        (m) => m.adContributionSettings,
      ),
    'insights/forecasts/demand-chart': () =>
      import('@marketplace/insights/forecasts/widget-demand-chart').then(
        (m) => m.demandChartSettings,
      ),
  },
};
