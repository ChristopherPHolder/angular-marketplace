export interface MetricDefinition {
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly unit?: 'money';
  /** Days can't be added up, as with a rating. Its parts have no shares either. */
  readonly isAverage?: true;
  /** For numbers that should be low, such as what an account costs. */
  readonly lessIsBetter?: true;
}

/** Every number we count, and what it is called wherever it turns up. */
export const METRICS = {
  impressions: { label: 'Times shown' },
  position: { label: 'Average place', isAverage: true, lessIsBetter: true },
  'click-rate': { label: 'Clicks per 100', isAverage: true },
  searches: { label: 'Searches' },
  'search-clicks': { label: 'Clicks from search' },
  'missed-searches': { label: 'Without results', lessIsBetter: true },
  views: { label: 'Views' },
  visitors: { label: 'Visitors' },
  'new-visitors': { label: 'New visitors' },
  'time-on-page': { label: 'Seconds on a page', isAverage: true },
  favorites: { label: 'Saved' },
  questions: { label: 'Questions' },
  shares: { label: 'Shared' },
  'bag-adds': { label: 'Put in a bag' },
  checkouts: { label: 'Started to pay' },
  conversion: { label: 'Orders per 100 views', isAverage: true },
  orders: { label: 'Orders' },
  revenue: { label: 'Revenue', unit: 'money' },
  'average-order': { label: 'Average order', unit: 'money', isAverage: true },
  refunds: { label: 'Paid back', unit: 'money', lessIsBetter: true },
  rating: { label: 'Rating', isAverage: true },
  buyers: { label: 'Buyers' },
  'repeat-buyers': { label: 'Came back' },
  'price-index': { label: 'Price against others', isAverage: true },
  'answer-time': {
    label: 'Hours to answer',
    isAverage: true,
    lessIsBetter: true,
  },
  'ad-orders': { label: 'Orders from ads' },
  'ad-spend': { label: 'Spent on ads', unit: 'money', lessIsBetter: true },
  demand: { label: 'Expected searches' },
  supply: { label: 'Expected listings' },
  'sign-ups': { label: 'New accounts' },
  'cost-per-account': {
    label: 'Cost of an account',
    unit: 'money',
    isAverage: true,
    lessIsBetter: true,
  },
  'new-listings': { label: 'New listings' },
  'sell-through': { label: 'Sold per 100 listed', isAverage: true },
  'active-sellers': { label: 'Active sellers' },
  'widget-views': { label: 'Seen' },
  'widget-clicks': { label: 'Clicked' },
  cases: { label: 'Cases', lessIsBetter: true },
  claims: { label: 'Claims', lessIsBetter: true },
  'open-claims': { label: 'Open claims', isAverage: true, lessIsBetter: true },
} as const satisfies Readonly<Record<string, MetricDefinition>>;

export type MetricName = keyof typeof METRICS;

export const metricDefinition = (name: MetricName): MetricDefinition =>
  METRICS[name];
