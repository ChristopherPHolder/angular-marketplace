import { ReportDescription } from '@marketplace/core/reporting/util';

export const SEARCH_TERMS: ReportDescription = {
  page: 'insights/search-terms/search-terms',
  title: 'Search terms',
  intro: 'What people typed before they found you.',
  metrics: ['searches', 'search-clicks', 'missed-searches'],
  splits: [
    { name: 'term', label: 'Words', heading: 'By what people typed' },
    { name: 'device', label: 'Device', heading: 'By device' },
    { name: 'country', label: 'Country', heading: 'By country' },
  ],
  notes: [
    {
      heading: 'Words nobody found anything for',
      text: 'Choose “Without results” to see them. If you have something like it, put these words into its title.',
    },
  ],
};
