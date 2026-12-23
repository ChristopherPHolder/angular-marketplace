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
