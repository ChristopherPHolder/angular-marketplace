// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'plan/running-campaigns': preset('records/explorer/record-list', {
    kind: 'marketing-campaign',
    title: 'Running campaigns',
    empty: 'Nothing is running',
    as: 'table',
    sort: 'endsAt',
    filters: [{ name: 'status', value: 'running' }],
    whenEmpty: 'say',
  }),
  'campaigns/campaign-result': preset('records/explorer/record-breakdown', {
    kind: 'marketing-campaign',
    title: 'Spend by channel',
    empty: 'No campaign ran',
    by: 'channel',
    sum: 'spent',
    partLabel: 'Channel',
    valueLabel: 'Spent',
    whenEmpty: 'say',
  }),
  'newsletters/newsletter-result': preset('records/explorer/record-list', {
    kind: 'message-template',
    title: 'Latest newsletters',
    empty: 'No newsletter has been written yet',
    as: 'grid',
    sort: '-updatedAt',
    filters: [],
    link: 'marketing/newsletters/newsletter',
    whenEmpty: 'say',
  }),
  'coupons/coupons-used': preset('records/explorer/record-list', {
    kind: 'promotion',
    title: 'Coupons',
    empty: 'No coupon runs right now',
    as: 'grid',
    filters: [{ name: 'status', value: 'active' }],
    link: 'marketing/coupons/coupon',
    whenEmpty: 'say',
  }),
  'contests/running-contest': () =>
    import('@marketplace/marketing/contests/widget-running-contest').then(
      (m) => m.RunningContestWidget,
    ),
  'launches/launch-countdown': () =>
    import('@marketplace/marketing/launches/widget-launch-countdown').then(
      (m) => m.LaunchCountdownWidget,
    ),
  'partners/partner-link': () =>
    import('@marketplace/marketing/partners/widget-partner-link').then(
      (m) => m.PartnerLinkWidget,
    ),
  'spin-and-win/wheel-of-offers': () =>
    import('@marketplace/marketing/spin-and-win/widget-wheel-of-offers').then(
      (m) => m.WheelOfOffersWidget,
    ),
  'spin-and-win/scratch-card': () =>
    import('@marketplace/marketing/spin-and-win/widget-scratch-card').then(
      (m) => m.ScratchCardWidget,
    ),
  'spin-and-win/advent-calendar': () =>
    import('@marketplace/marketing/spin-and-win/widget-advent-calendar').then(
      (m) => m.AdventCalendarWidget,
    ),
  'price-comparison/feed-health': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Price feeds',
    empty: 'No feed is connected',
    as: 'grid',
    filters: [],
    whenEmpty: 'say',
  }),
};
