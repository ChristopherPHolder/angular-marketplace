import { ReportDescription } from '@marketplace/core/reporting/util';

export const ENGAGEMENT: ReportDescription = {
  page: 'insights/engagement/engagement',
  title: 'Engagement',
  intro: 'Who saves, asks and comes back.',
  metrics: ['favorites', 'questions', 'shares'],
  drawnAs: 'area',
  splits: [
    {
      name: 'listing',
      label: 'Listing',
      heading: 'By listing',
      link: 'insights/visibility/listing-visibility',
      permission: 'insights.visibility.view',
    },
    { name: 'country', label: 'Country', heading: 'By country' },
  ],
};
