// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const operationsArea: AreaRegistration = {
  path: 'operations',
  isForStaff: true,
  domains: ['personalisation', 'moderation', 'reported', 'disputes', 'fraud'],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'operations',
    {
      moderation: ['queue-size'],
      disputes: ['open-disputes'],
      fraud: ['risk-score'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
