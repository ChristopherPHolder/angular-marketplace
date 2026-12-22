import { ReportDescription } from '@marketplace/core/reporting/util';

export const WIDGET_PERFORMANCE: ReportDescription = {
  page: 'analytics/widget-performance/widget-performance',
  title: 'Widget performance',
  intro: 'Which widgets people see and use.',
  metrics: ['widget-clicks', 'widget-views'],
  drawnAs: 'bars',
  splits: [
    { name: 'widget', label: 'Widget', heading: 'By widget' },
    { name: 'device', label: 'Device', heading: 'By device' },
  ],
};
