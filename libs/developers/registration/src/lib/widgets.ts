// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/requests-today': preset('records/explorer/record-list', {
    kind: 'api-request',
    title: 'Latest requests',
    empty: 'No requests yet',
    as: 'grid',
    sort: '-at',
    filters: [],
    whenEmpty: 'say',
  }),
  'api-explorer/try-a-request': () =>
    import('@marketplace/developers/api-explorer/widget-try-a-request').then(
      (m) => m.TryARequestWidget,
    ),
  'webhooks/failed-webhooks': preset('records/explorer/record-list', {
    kind: 'webhook',
    title: 'Failing webhooks',
    empty: 'Every webhook arrives',
    as: 'grid',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'failing' }],
    link: 'developers/webhooks/webhook',
    whenEmpty: 'say',
  }),
  'request-log/error-rate': preset('records/explorer/record-list', {
    kind: 'api-request',
    title: 'Slowest requests',
    empty: 'No requests yet',
    as: 'grid',
    sort: '-milliseconds',
    filters: [],
    link: 'developers/request-log/request-details',
    whenEmpty: 'say',
  }),
  'app-store/featured-apps': preset('records/explorer/record-list', {
    kind: 'app',
    title: 'Featured apps',
    empty: 'No apps yet',
    as: 'grid',
    sort: '-installs',
    filters: [{ name: 'status', value: 'live' }],
    link: 'developers/app-store/app-page',
    whenEmpty: 'say',
  }),
  'installed-apps/app-updates': preset('records/explorer/record-list', {
    kind: 'installed-app',
    title: 'Apps waiting for you',
    empty: 'No app asks for anything',
    as: 'grid',
    filters: [{ name: 'status', value: 'asks' }],
    link: 'developers/installed-apps/app-settings',
    whenEmpty: 'say',
  }),
};
