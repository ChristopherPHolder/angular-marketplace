/** What the widgets about a seller’s plan show. */
import { stat } from '../../families/numbers.mjs';

const made = stat({
  doc: 'How much of the plan is taken by live listings.',
  title: 'Your plan',
  injects: `  private readonly live = this.store.listings(() => ({ filters: { status: 'live' }, pageSize: 1 }));`,
  counts: [
    [
      'Live listings',
      `computed(() => (this.live.hasValue() ? (this.live.value()?.total ?? 0) : 0))`,
    ],
    [
      'Places left',
      `computed(() => placesLeft(this.live.hasValue() ? (this.live.value()?.total ?? 0) : 0))`,
    ],
  ],
  expected: {
    seed: "{ listings: listingMother.list(3, { status: 'live' }) }",
    value: 3,
  },
  testing: ['entities/listing/testing', 'selling/plans/util'],
});

export default { 'plans/plan-usage': made };
