import type { WidgetPresets } from '@marketplace/core/widgets/util';

/** The widgets of this area that are a shared one with options of their own. */
export const presets: WidgetPresets = {
  'home/requests-today': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'api-request',
      title: 'Latest requests',
      empty: 'No requests yet',
      as: 'grid',
      sort: '-at',
      whenEmpty: 'say',
    },
  },
  'webhooks/failed-webhooks': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'webhook',
      title: 'Failing webhooks',
      empty: 'Every webhook arrives',
      as: 'grid',
      sort: '-createdAt',
      filters: [{ name: 'status', value: 'failing' }],
      link: 'developers/webhooks/webhook',
      whenEmpty: 'say',
    },
  },
  'request-log/error-rate': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'api-request',
      title: 'Slowest requests',
      empty: 'No requests yet',
      as: 'grid',
      sort: '-milliseconds',
      link: 'developers/request-log/request-details',
      whenEmpty: 'say',
    },
  },
  'app-store/featured-apps': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'app',
      title: 'Featured apps',
      empty: 'No apps yet',
      as: 'grid',
      sort: '-installs',
      filters: [{ name: 'status', value: 'live' }],
      link: 'developers/app-store/app-page',
      whenEmpty: 'say',
    },
  },
  'installed-apps/app-updates': {
    like: 'records/explorer/record-list',
    options: {
      kind: 'installed-app',
      title: 'Apps waiting for you',
      empty: 'No app asks for anything',
      as: 'grid',
      filters: [{ name: 'status', value: 'asks' }],
      link: 'developers/installed-apps/app-settings',
      whenEmpty: 'say',
    },
  },
};
