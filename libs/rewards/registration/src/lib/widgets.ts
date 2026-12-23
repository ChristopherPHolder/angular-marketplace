// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/points-liability': preset('records/explorer/record-breakdown', {
    kind: 'reward',
    title: 'Points at stake',
    empty: 'No rewards yet',
    by: 'kind',
    sum: 'points',
    partLabel: 'Kind',
    valueLabel: 'Points',
    whenEmpty: 'say',
  }),
  'home/active-members': () =>
    import('@marketplace/rewards/home/widget-active-members').then(
      (m) => m.ActiveMembersWidget,
    ),
  'home/redemptions-today': () =>
    import('@marketplace/rewards/home/widget-redemptions-today').then(
      (m) => m.RedemptionsTodayWidget,
    ),
  'earning-rules/cost-of-points': () =>
    import('@marketplace/rewards/earning-rules/widget-cost-of-points').then(
      (m) => m.CostOfPointsWidget,
    ),
  'earning-rules/top-action': () =>
    import('@marketplace/rewards/earning-rules/widget-top-action').then(
      (m) => m.TopActionWidget,
    ),
  'earning-rules/upcoming-bonus': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Coming bonuses',
    empty: 'No bonus is planned',
    as: 'rows',
    sort: 'validFrom',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'rewards/earning-rules/earning-rule',
    whenEmpty: 'say',
  }),
  'catalog-of-rewards/most-wanted': preset('records/explorer/record-list', {
    kind: 'reward',
    title: 'Most wanted',
    empty: 'No rewards yet',
    as: 'carousel',
    sort: '-redeemed',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'rewards/catalog-of-rewards/reward-detail',
    whenEmpty: 'say',
  }),
  'catalog-of-rewards/stock-of-rewards': preset(
    'records/explorer/record-list',
    {
      kind: 'reward',
      title: 'Running out',
      empty: 'Every reward is in stock',
      as: 'table',
      sort: 'stock',
      filters: [{ name: 'status', value: 'offered' }],
      link: 'rewards/catalog-of-rewards/reward-detail',
      whenEmpty: 'say',
    },
  ),
  'catalog-of-rewards/new-rewards': preset('records/explorer/record-list', {
    kind: 'reward',
    title: 'New rewards',
    empty: 'No new rewards',
    as: 'grid',
    sort: 'points',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'rewards/catalog-of-rewards/reward-detail',
    whenEmpty: 'say',
  }),
  'redemptions/pending': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'Redemptions to fulfil',
    empty: 'Nothing is pending',
    as: 'rows',
    sort: 'placedAt',
    filters: [{ name: 'status', value: 'placed' }],
    link: 'rewards/redemptions/redemption',
    whenEmpty: 'say',
  }),
  'redemptions/unusual-activity': () =>
    import('@marketplace/rewards/redemptions/widget-unusual-activity').then(
      (m) => m.UnusualActivityWidget,
    ),
  'redemptions/average-value': preset('records/explorer/record-breakdown', {
    kind: 'order',
    title: 'Value by way of delivery',
    empty: 'No redemptions yet',
    by: 'deliveryMode',
    sum: 'total',
    partLabel: 'Delivery',
    valueLabel: 'Value',
    whenEmpty: 'say',
  }),
  'tiers-program/near-next-level': () =>
    import('@marketplace/rewards/tiers-program/widget-near-next-level').then(
      (m) => m.NearNextLevelWidget,
    ),
  'tiers-program/downgrades': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Losing their level',
    empty: 'Nobody drops a level',
    as: 'table',
    sort: 'lastSeenAt',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'tiers-program/perk-use': () =>
    import('@marketplace/rewards/tiers-program/widget-perk-use').then(
      (m) => m.PerkUseWidget,
    ),
  'challenges/joined-today': () =>
    import('@marketplace/rewards/challenges/widget-joined-today').then(
      (m) => m.JoinedTodayWidget,
    ),
  'challenges/completions': () =>
    import('@marketplace/rewards/challenges/widget-completions').then(
      (m) => m.CompletionsWidget,
    ),
  'challenges/ending-soon': () =>
    import('@marketplace/rewards/challenges/widget-ending-soon').then(
      (m) => m.EndingSoonWidget,
    ),
  'referral-program/top-advocates': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Top advocates',
    empty: 'No advocates yet',
    as: 'grid',
    sort: '-purchases',
    filters: [{ name: 'status', value: 'active' }],
    link: 'rewards/referral-program/referral',
    whenEmpty: 'say',
  }),
  'referral-program/pending-rewards': preset('records/explorer/record-list', {
    kind: 'campaign',
    title: 'Rewards not yet paid',
    empty: 'Every reward is paid',
    as: 'rows',
    sort: 'startsAt',
    filters: [{ name: 'status', value: 'review' }],
    whenEmpty: 'say',
  }),
  'referral-program/fraud-flags': preset('records/explorer/record-list', {
    kind: 'campaign',
    title: 'Flagged referrals',
    empty: 'Nothing is flagged',
    as: 'grid',
    sort: '-startsAt',
    filters: [{ name: 'status', value: 'rejected' }],
    whenEmpty: 'say',
  }),
  'partner-rewards/points-in': () =>
    import('@marketplace/rewards/partner-rewards/widget-points-in').then(
      (m) => m.PointsInWidget,
    ),
  'partner-rewards/points-out': preset('records/explorer/record-list', {
    kind: 'reward',
    title: 'Rewards of partners',
    empty: 'No partner rewards',
    as: 'rows',
    sort: '-points',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'rewards/partner-rewards/reward-partner',
    whenEmpty: 'say',
  }),
  'partner-rewards/due-amount': preset('records/explorer/record-breakdown', {
    kind: 'partner',
    title: 'Owed to partners',
    empty: 'Nothing is due',
    by: 'kind',
    sum: 'earned',
    partLabel: 'Kind',
    valueLabel: 'Earned',
    whenEmpty: 'say',
  }),
  'store-credit/unused-credit': preset('records/explorer/record-breakdown', {
    kind: 'ledger-entry',
    title: 'Unused credit',
    empty: 'No credit is open',
    by: 'side',
    sum: 'amount',
    partLabel: 'Side',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
  'store-credit/issued-today': () =>
    import('@marketplace/rewards/store-credit/widget-issued-today').then(
      (m) => m.IssuedTodayWidget,
    ),
  'store-credit/breakage': () =>
    import('@marketplace/rewards/store-credit/widget-breakage').then(
      (m) => m.BreakageWidget,
    ),
  'gift-programs/unopened-gifts': preset('records/explorer/record-list', {
    kind: 'reward',
    title: 'Unopened gifts',
    empty: 'Every gift was opened',
    as: 'grid',
    sort: 'redeemed',
    filters: [{ name: 'status', value: 'offered' }],
    link: 'rewards/gift-programs/gift-program',
    whenEmpty: 'say',
  }),
  'gift-programs/budget-used': () =>
    import('@marketplace/rewards/gift-programs/widget-budget-used').then(
      (m) => m.BudgetUsedWidget,
    ),
  'gift-programs/popular-choice': () =>
    import('@marketplace/rewards/gift-programs/widget-popular-choice').then(
      (m) => m.PopularChoiceWidget,
    ),
  'birthdays/celebrating-today': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Celebrating',
    empty: 'Nobody celebrates today',
    as: 'carousel',
    sort: 'name',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'birthdays/redeemed': () =>
    import('@marketplace/rewards/birthdays/widget-redeemed').then(
      (m) => m.RedeemedWidget,
    ),
  'birthdays/cost': preset('records/explorer/record-breakdown', {
    kind: 'campaign',
    title: 'Cost of greetings',
    empty: 'Nothing was spent',
    by: 'status',
    sum: 'spent',
    partLabel: 'State',
    valueLabel: 'Spent',
    whenEmpty: 'say',
  }),
  'program-terms/unaccepted': preset('records/explorer/record-list', {
    kind: 'policy',
    title: 'Terms not yet in force',
    empty: 'Everything is accepted',
    as: 'rows',
    sort: 'effectiveAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'rewards/program-terms/program-term',
    whenEmpty: 'say',
  }),
  'program-terms/next-change': () =>
    import('@marketplace/rewards/program-terms/widget-next-change').then(
      (m) => m.NextChangeWidget,
    ),
  'program-terms/complaints': () =>
    import('@marketplace/rewards/program-terms/widget-complaints').then(
      (m) => m.ComplaintsWidget,
    ),
};
