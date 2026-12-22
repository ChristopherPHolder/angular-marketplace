import { ReportDescription } from '@marketplace/core/reporting/util';

export const MARKET_HEALTH: ReportDescription = {
  page: 'analytics/health/market-health',
  title: 'Market health',
  intro: 'The six numbers that say whether a market is well.',
  metrics: [
    'revenue',
    'orders',
    'visitors',
    'new-listings',
    'open-claims',
    'answer-time',
  ],
  splits: [
    { name: 'country', label: 'Country', heading: 'By country' },
    { name: 'device', label: 'Device', heading: 'By device' },
  ],
};
