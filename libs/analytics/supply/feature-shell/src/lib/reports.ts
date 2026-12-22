import { ReportDescription } from '@marketplace/core/reporting/util';

export const SUPPLY_AND_DEMAND: ReportDescription = {
  page: 'analytics/supply/supply-and-demand',
  title: 'Supply and demand',
  intro: 'What people look for, and what there is.',
  metrics: ['searches', 'new-listings', 'sell-through'],
  notes: [
    {
      heading: 'Where sellers are missing',
      text: 'A category with many searches and few new listings needs sellers. One where little is sold has enough of them.',
    },
  ],
  splits: [
    {
      name: 'category',
      label: 'Category',
      heading: 'By category',
      link: 'discovery/categories/category',
    },
    { name: 'country', label: 'Country', heading: 'By country' },
  ],
};
