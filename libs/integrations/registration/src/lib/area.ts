// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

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
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
