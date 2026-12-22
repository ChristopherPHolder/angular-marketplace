/** What the widgets show that tell sellers how they are doing. */
import { several } from '../families/about.mjs';
import { collection } from '../families/collection.mjs';
import { chart, match, ranking, stat } from '../families/numbers.mjs';
import { explainer } from '../families/reading.mjs';

export const INSIGHTS = {
  'summary/performance-score': match({
    doc: 'How well a seller does what they set out to do, in one number.',
    title: 'Your score',
    verdicts: [
      'There is room to grow',
      'You are on a good way',
      'You are doing very well',
    ],
    rows: ['Rating | 90 | How happy buyers are, from 1 to 5'],
    expectedShares: [90],
    empty: 'Set a goal for one of your numbers, and see here how close you are',
    before: `/** How much of the goal is reached, in percent. Some numbers are better when they are low. */
const reached = ({ value, target = 0, goodWhen }: Metric) =>
  Math.min(100, Math.round((goodWhen === 'down' ? target / Math.max(value, 1) : value / target) * 100));`,
    feed: (at) => {
      const base = several(at, 'metric', {
        request: '{ pageSize: 50 }',
        empty:
          'Set a goal for one of your numbers, and see here how close you are',
        seed: '{ metrics: [metric] }',
        fixtures: `const metric = metricMother.build({ id: 'demo:1', label: 'Rating', explanation: 'How happy buyers are, from 1 to 5', value: 4.5, target: 5, goodWhen: 'up' });`,
      });
      base.resources[0].isEmpty = '!parts().length';
      return {
        base: {
          ...base,
          inputs: [],
          mount: { ...base.mount, providers: ['provideApiClientFake()'] },
        },
        rowDoc: 'One of the numbers a seller has a goal for.',
        members: `  protected readonly parts = computed((): readonly ${at.name}Part[] => {
    const metrics = this.metrics.hasValue() ? (this.metrics.value()?.items ?? []) : [];
    return metrics
      .filter(({ target }) => target)
      .map((metric) => ({ name: metric.label, share: reached(metric), text: metric.explanation }));
  });`,
      };
    },
  }),
  'summary/what-changed': stat({
    doc: 'What came in lately, and whether that is more than before.',
    title: 'Revenue',
    report: ['revenue', 'money'],
  }),

  'visibility/impressions-chart': chart({
    doc: 'How often listings were shown to somebody, or how high up they stood.',
    title: 'How often people see you',
    report: 'impressions',
  }),
  'visibility/search-position': stat({
    doc: 'The place listings have in search results on average. First is best.',
    title: 'Average place in results',
    report: ['position', 'number'],
    lessIsBetter: true,
  }),
  'visibility/visibility-tips': explainer({
    doc: 'What makes a listing come up more often.',
    title: 'Be seen more often',
    rowsLabel: 'Tips',
    rows: [
      'Show it from every side | Listings with six pictures or more are opened twice as often.',
      'Say what it is first | People read the first five words of a title. Colours and praise can wait.',
      'Fill in the details | Whoever filters by size only finds you when you say the size.',
      'Answer quickly | Sellers who answer within a few hours stand higher up.',
      'Keep prices close to others | A look at the price guide takes a minute.',
    ],
  }),

  'search-terms/top-search-terms': ranking({
    doc: 'The words that led people to somebody’s listings.',
    title: 'What people searched to find you',
    what: 'Words',
    measure: 'Searches',
    parts: {},
    empty: 'Nobody has found you by searching yet',
  }),
  'search-terms/missed-searches': ranking({
    doc: 'What people looked for and didn’t find, for ideas about what to offer.',
    title: 'What people didn’t find',
    what: 'Words',
    measure: 'Searches without a result',
    parts: { call: 'missed', metric: 'missed-searches' },
    empty: 'Everybody found something',
  }),

  'traffic/views-chart': chart({
    doc: 'How many people looked, and for how long.',
    title: 'Visits to your listings',
    report: 'views',
  }),
  'engagement/favourites-trend': chart({
    doc: 'What people do besides looking: saving, asking and sharing.',
    title: 'What people do with your listings',
    report: 'favorites',
  }),
  'conversion/conversion-chart': chart({
    doc: 'How many of those who look also buy.',
    title: 'From looking to buying',
    report: 'conversion',
  }),

  'revenue/revenue-chart': chart({
    doc: 'What came in, day by day.',
    title: 'Revenue',
    report: 'revenue',
  }),
  'revenue/best-sellers': ranking({
    doc: 'The listings that brought in most.',
    title: 'What sells best',
    what: 'Listing',
    measure: 'Revenue',
    parts: {},
    empty: 'Nothing was sold on these days',
  }),
  'customers/buyer-map': ranking({
    doc: 'The countries most buyers come from.',
    title: 'Where your buyers are',
    what: 'Country',
    measure: 'Buyers',
    parts: {},
    empty: 'Nobody has bought anything on these days',
  }),
  'benchmarks/benchmark-card': stat({
    doc: 'A seller’s prices next to those of others like them. 100 is the usual price.',
    title: 'Your prices, when 100 is usual',
    report: ['price-index', 'number'],
  }),
  'ad-impact/ad-contribution': chart({
    doc: 'What came in because of ads, and what they cost.',
    title: 'What your ads bring in',
    report: 'ad-orders',
  }),
  'forecasts/demand-chart': chart({
    doc: 'What people are expected to look for, and how much of it there will be.',
    title: 'What people will look for',
    report: 'demand',
  }),
  'alerts/latest-insight-alerts': collection({
    entity: 'notification',
    doc: 'Numbers that went up or down more than usual.',
    title: 'Something changed',
    empty: 'Nothing unusual. We tell you when something is',
    whenEmpty: 'say',
    sort: '-sentAt',
    all: { path: 'insights/alerts/insight-alerts', label: 'All alerts' },
  }),
};
