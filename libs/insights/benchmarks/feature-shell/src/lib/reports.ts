import { ReportDescription } from '@marketplace/core/reporting/util';

export const COMPARE_WITH_SIMILAR_SELLERS: ReportDescription = {
  page: 'insights/benchmarks/compare-with-similar-sellers',
  title: 'Compare with similar sellers',
  intro: 'You, and what the other shops here have on average.',
  metrics: ['answer-time', 'rating', 'conversion', 'orders', 'refunds'],
  comparedWith: 'similar',
};

export const PRICE_POSITION: ReportDescription = {
  page: 'insights/benchmarks/price-position',
  title: 'Price position',
  intro: 'Whether you are cheap, fair or dear.',
  metrics: ['price-index', 'conversion'],
  splits: [
    {
      name: 'listing',
      label: 'Listing',
      heading: 'By listing',
      metric: 'price-index',
      link: 'insights/visibility/listing-visibility',
      permission: 'insights.visibility.view',
    },
  ],
  notes: [
    {
      heading: 'How to read it',
      text: 'At 100 you ask what others ask for the same thing. Above it you are dearer, below it cheaper.',
    },
  ],
};
