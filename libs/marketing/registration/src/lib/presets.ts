import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'plan/running-campaigns': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'marketing-campaign',
      title: 'Running campaigns',
      empty: 'Nothing is running',
      as: 'table',
      sort: 'endsAt',
      filters: [{ name: 'status', value: 'running' }],
      whenEmpty: 'say',
    },
  },
  'campaigns/campaign-result': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'marketing-campaign',
      title: 'Spend by channel',
      empty: 'No campaign ran',
      by: 'channel',
      sum: 'spent',
      partLabel: 'Channel',
      valueLabel: 'Spent',
      whenEmpty: 'say',
    },
  },
  'newsletters/newsletter-result': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'message-template',
      title: 'Latest newsletters',
      empty: 'No newsletter has been written yet',
      as: 'grid',
      sort: '-updatedAt',
      link: 'marketing/newsletters/newsletter',
      whenEmpty: 'say',
    },
  },
  'coupons/coupons-used': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'promotion',
      title: 'Coupons',
      empty: 'No coupon runs right now',
      as: 'grid',
      filters: [{ name: 'status', value: 'active' }],
      link: 'marketing/coupons/coupon',
      whenEmpty: 'say',
    },
  },
  'contests/running-contest': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'marketing-campaign',
      title: 'Contest ends in',
      empty: 'No contest is running',
      when: 'endsAt',
      linkLabel: 'Have a look',
      filters: [{ name: 'status', value: 'running' }],
      link: 'marketing/contests/contest',
      whenEmpty: 'say',
    },
  },
  'launches/launch-countdown': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'marketing-campaign',
      title: 'Next launch',
      empty: 'No launch is planned',
      when: 'startsAt',
      linkLabel: 'Have a look',
      filters: [{ name: 'status', value: 'scheduled' }],
      link: 'marketing/launches/launch-room',
      whenEmpty: 'say',
    },
  },
  'partners/partner-link': {
    like: 'records/explorer/record-spotlight',
    options: {
      kind: 'partner',
      title: 'Partner of the moment',
      empty: 'There are no partners',
      words: 'about',
      linkLabel: 'Open partner of the moment',
      page: 'marketing/partners',
      sort: 'name',
      filters: [{ name: 'status', value: 'active' }],
      whenEmpty: 'say',
    },
  },
  'spin-and-win/advent-calendar': {
    like: 'blocks/text/checklist',
    options: {
      title: 'Advent calendar',
      things: [
        { name: 'Door one', text: 'Free delivery' },
        { name: 'Door two', text: 'Five percent off' },
        { name: 'Door three', text: 'A gift with your order' },
        { name: 'Door four', text: 'Double points' },
      ],
      canTick: true,
    },
  },
  'price-comparison/feed-health': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'source-connection',
      title: 'Price feeds',
      empty: 'No feed is connected',
      as: 'grid',
      whenEmpty: 'say',
    },
  },
};
