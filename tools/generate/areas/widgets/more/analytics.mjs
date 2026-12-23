/** `analytics`: one number or picture for each question about a market. */
import { chart, ranking, stat } from '../../families/numbers.mjs';

const tile = (title, doc, report, lessIsBetter) =>
  stat({ doc, title, report, lessIsBetter });

export default {
  'health/metric-tile': tile(
    'Visitors',
    'How many came, and how that changed.',
    ['visitors', 'number'],
  ),
  'health/live-activity': chart({
    doc: 'Visitors day by day.',
    title: 'Activity',
    report: 'visitors',
  }),
  'sales/market-sales-chart': chart({
    doc: 'What the market sold, day by day.',
    title: 'Sales',
    report: 'revenue',
  }),
  'acquisition/channel-chart': ranking({
    doc: 'Where new visitors come from.',
    title: 'Where people come from',
    what: 'Channel',
    measure: 'New visitors',
    parts: {},
    empty: 'Nobody new yet',
  }),
  'funnels/funnel-chart': ranking({
    doc: 'How many reach each step.',
    title: 'The way to an order',
    what: 'Step',
    measure: 'Started',
    parts: {},
    empty: 'Nothing to count yet',
  }),
  'search-quality/zero-result-rate': tile(
    'Searches without results',
    'How often people found nothing.',
    ['empty-searches', 'number'],
    true,
  ),
  'supply/supply-gauge': tile('New listings', 'How much new there is to buy.', [
    'new-listings',
    'number',
  ]),
  'cohorts/retention-grid': chart({
    doc: 'How many come back, day by day.',
    title: 'Coming back',
    report: 'returning',
  }),
  'seller-performance/top-sellers': ranking({
    doc: 'The sellers that are most active.',
    title: 'Top sellers',
    what: 'Seller',
    measure: 'Active sellers',
    parts: {},
    empty: 'No sellers yet',
  }),
  'widget-performance/widget-score': ranking({
    doc: 'The widgets people see most.',
    title: 'Most seen widgets',
    what: 'Widget',
    measure: 'Seen',
    parts: {},
    empty: 'Nothing was seen yet',
  }),
  'service-quality/complaint-rate': tile(
    'Claims',
    'How many complaints came in.',
    ['claims', 'number'],
    true,
  ),
  'dashboards/dashboard-card': tile(
    'Revenue',
    'One number to keep an eye on.',
    ['revenue', 'money'],
  ),
};
