import { ReportDescription } from '@marketplace/core/reporting/util';

export const SEARCH_QUALITY: ReportDescription = {
  page: 'analytics/search-quality/search-quality',
  title: 'Search quality',
  intro: 'Whether people find what they look for.',
  metrics: ['searches', 'impressions'],
  splits: [
    { name: 'category', label: 'Category', heading: 'By category' },
    { name: 'device', label: 'Device', heading: 'By device' },
  ],
};

export const SEARCHES_WITHOUT_RESULTS: ReportDescription = {
  page: 'analytics/search-quality/searches-without-results',
  title: 'Searches without results',
  intro: 'People wanted this, and got nothing.',
  metrics: ['missed-searches', 'searches'],
  parent: { path: 'analytics/search-quality', title: 'Search quality' },
  splits: [
    { name: 'term', label: 'Words', heading: 'By what people typed' },
    { name: 'device', label: 'Device', heading: 'By device' },
  ],
};
