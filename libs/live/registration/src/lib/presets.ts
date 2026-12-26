import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'home/live-now': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'live-show',
      title: 'Live now',
      empty: 'No show is on',
      as: 'carousel',
      sort: '-startsAt',
      filters: [{ name: 'status', value: 'live' }],
      whenEmpty: 'hide',
    },
  },
  'shows/next-show': {
    like: 'records/explorer/record-countdown',
    options: {
      kind: 'live-show',
      title: 'Next show',
      empty: 'No show is planned',
      when: 'startsAt',
      linkLabel: 'Have a look',
      filters: [{ name: 'status', value: 'scheduled' }],
      link: 'live/shows/show',
      whenEmpty: 'hide',
    },
  },
  'replays/best-moments': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'live-show',
      title: 'Best moments',
      empty: 'No replay yet',
      as: 'grid',
      sort: '-viewers',
      filters: [{ name: 'status', value: 'ended' }],
      link: 'live/replays/replay',
      whenEmpty: 'hide',
    },
  },
  'audience/live-vote': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'question',
      title: 'Questions from the audience',
      empty: 'Nobody has asked yet',
      as: 'rows',
      sort: '-helpful',
      filters: [{ name: 'status', value: 'open' }],
      whenEmpty: 'hide',
    },
  },
  'results/show-sales': {
    like: 'records/explorer/record-breakdown',
    options: {
      kind: 'metric',
      title: 'Show sales',
      empty: 'Nothing was sold',
      by: 'group',
      sum: 'value',
      partLabel: 'Group',
      valueLabel: 'Sales',
      whenEmpty: 'say',
    },
  },
};
