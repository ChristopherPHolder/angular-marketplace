// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const developersArea: AreaRegistration = {
  path: 'developers',
  isForStaff: false,
  domains: [
    'home',
    'docs',
    'api-explorer',
    'api-keys',
    'webhooks',
    'request-log',
    'my-apps',
    'app-store',
    'installed-apps',
    'app-review',
    'sandbox',
    'widgets-for-websites',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'developers',
    {
      home: ['requests-today'],
      'api-explorer': ['try-a-request'],
      webhooks: ['failed-webhooks'],
      'request-log': ['error-rate'],
      'app-store': ['featured-apps'],
      'installed-apps': ['app-updates'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
