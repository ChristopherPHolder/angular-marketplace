// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const integrationsArea: AreaRegistration = {
  path: 'integrations',
  isForStaff: true,
  domains: [
    'home',
    'connector-catalog',
    'sync-jobs',
    'field-mappings',
    'error-queue',
    'erp',
    'edi',
    'files',
    'events-stream',
    'api-usage',
    'environments',
    'monitoring',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'integrations',
    {
      home: ['failing-now', 'sync-volume', 'expiring-credentials'],
      'connector-catalog': ['new-connectors', 'most-used', 'deprecated'],
      'sync-jobs': ['running-now', 'next-run', 'slowest-job'],
      'field-mappings': ['unmapped-fields', 'broken-mappings', 'last-change'],
      'error-queue': ['queue-depth', 'oldest-error', 'error-spike'],
      erp: ['unposted-orders', 'last-posting', 'mismatched-totals'],
      edi: ['unacknowledged', 'rejected-messages', 'partner-status'],
      files: ['missing-file', 'late-arrivals', 'file-size-alert'],
      'events-stream': [
        'lagging-consumers',
        'events-per-minute',
        'dead-letters',
      ],
      'api-usage': ['top-consumer', 'near-quota', 'error-share'],
      environments: ['drift-found', 'pending-promotion', 'last-release'],
      monitoring: ['open-alerts', 'uptime-today', 'on-call'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
