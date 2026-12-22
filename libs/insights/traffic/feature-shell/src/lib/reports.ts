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
