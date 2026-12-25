import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'broadcasts/broadcast-status': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'notification',
      title: 'Latest broadcasts',
      empty: 'Nothing was sent yet',
      as: 'grid',
      sort: '-sentAt',
      whenEmpty: 'say',
    },
  },
  'experiments/experiment-result': {
    like: 'blocks/numbers/score',
    options: {
      title: 'Experiment result',
      parts: [
        { name: 'Clicks', share: 72, text: 'The new version is clicked more' },
        { name: 'Orders', share: 55, text: 'About the same as before' },
        { name: 'Returns', share: 66, text: 'Slightly fewer' },
      ],
    },
  },
  'search-tuning/ranking-preview': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'listing',
      title: 'Ranking preview',
      empty: 'Nothing to rank',
      as: 'grid',
      sort: '-publishedAt',
      filters: [{ name: 'status', value: 'live' }],
      link: 'listing/details',
      whenEmpty: 'say',
    },
  },
  'sources/source-health': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'source-connection',
      title: 'Sources',
      empty: 'No source is connected',
      as: 'grid',
      link: 'studio/sources/source-choice',
      whenEmpty: 'say',
    },
  },
  'imports/import-status': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'source-connection',
      title: 'Latest imports',
      empty: 'Nothing was imported yet',
      as: 'grid',
      sort: '-lastRunAt',
      link: 'studio/imports/import-run',
      whenEmpty: 'say',
    },
  },
};
