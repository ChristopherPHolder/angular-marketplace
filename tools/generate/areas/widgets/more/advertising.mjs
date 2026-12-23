/** What the widgets about ads show. */
import { collection } from '../../families/collection.mjs';
import { goal, stat } from '../../families/numbers.mjs';
import { progress, spotlight } from '../../families/telling.mjs';

const budgetLeft = goal({
  doc: 'How much of its budget the running campaign has used.',
  title: 'Budget used, in percent',
  of: {
    entity: 'campaign',
    first: true,
    value: 'budgetShare(campaign)',
    sort: '-startsAt',
    filters: "status: 'running'",
    with: "status: 'running', budget: { amount: 200, currency: 'EUR' }, spent: { amount: 100, currency: 'EUR' }",
  },
  empty: 'No campaign is running',
  example: 50,
  target: 100,
  reached: 'used',
  open: 'left',
});

const summed = (field) =>
  `computed(() => (this.campaigns.hasValue() ? (this.campaigns.value()?.items ?? []) : []).reduce((sum, one) => sum + (one.${field} ?? 0), 0))`;

export default {
  'campaigns/campaign-status': progress({
    entity: 'campaign',
    doc: 'The newest campaign, from draft to its end.',
    title: 'Your campaign',
    empty: 'You have no campaign yet',
    status: 'running',
    way: ['draft', 'review', 'running', 'ended'],
    moments: [
      ['Starts', 'startsAt'],
      ['Ends', 'endsAt'],
    ],
    path: 'advertising/campaigns',
    linkLabel: 'All campaigns',
    next: {
      review: 'We look at it, usually within a day.',
      running: 'People see it now.',
    },
  }),
  'boosts/sponsored-listings': collection({
    entity: 'listing',
    doc: 'Listings somebody pays to have seen, marked as ads by their heading.',
    title: 'Sponsored',
    empty: 'There are no sponsored listings right now',
    filters: "status: 'live'",
    sort: '-publishedAt',
    count: 4,
    arrangements: { 'in a grid': 'grid', carousel: 'carousel' },
  }),
  'boosts/sponsored-sellers': collection({
    entity: 'seller',
    doc: 'Sellers who pay to be introduced.',
    title: 'Sponsored sellers',
    empty: 'There are no sponsored sellers right now',
    filters: "status: 'active'",
    sort: '-rating',
    count: 3,
  }),
  'creatives/ad-preview': spotlight({
    entity: 'campaign',
    doc: 'What the newest ad looks like to the people who see it.',
    title: 'How your ad looks',
    empty: 'There is no ad to show yet',
    picture: 'one().picture?.src',
    words: '{{ one().audience }}',
    path: 'advertising/creatives',
    linkLabel: 'Change it',
  }),
  'budgets/budget-left': (at) => {
    const made = budgetLeft(at);
    return { ...made, testing: [...made.testing, 'advertising/budgets/util'] };
  },
  'reports/ad-performance': stat({
    doc: 'What the ads of a seller have brought in so far.',
    title: 'How your ads do',
    injects: `  private readonly campaigns = this.store.list(() => ({ sort: '-startsAt', pageSize: 100 }));`,
    counts: [
      ['Times seen', summed('impressions')],
      ['Clicks', summed('clicks')],
      ['Sales', summed('sales')],
    ],
    expected: {
      seed: '{ campaigns: campaignMother.list(2, { impressions: 150, clicks: 12, sales: 1 }) }',
      value: 300,
    },
    testing: ['entities/campaign/testing'],
  }),
};
