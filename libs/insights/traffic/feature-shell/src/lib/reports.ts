import { ReportDescription } from '@marketplace/core/reporting/util';

export const TRAFFIC: ReportDescription = {
  page: 'insights/traffic/traffic',
  title: 'Traffic',
  intro: 'How many people came by, and when.',
  metrics: ['views', 'visitors', 'time-on-page'],
  drawnAs: 'area',
  splits: [
    { name: 'source', label: 'Source', heading: 'By source' },
    { name: 'country', label: 'Country', heading: 'By country' },
    { name: 'device', label: 'Device', heading: 'By device' },
    {
      name: 'listing',
      label: 'Listing',
      heading: 'By listing',
      link: 'insights/visibility/listing-visibility',
      permission: 'insights.visibility.view',
    },
  ],
};

export const TRAFFIC_SOURCES: ReportDescription = {
  page: 'insights/traffic/traffic-sources',
  title: 'Traffic sources',
  intro: 'Where your visitors come from.',
  metrics: ['visitors', 'orders', 'revenue'],
  drawnAs: 'bars',
  parent: { path: 'insights/traffic', title: 'Traffic' },
  splits: [{ name: 'source', label: 'Source', heading: 'By source' }],
};
