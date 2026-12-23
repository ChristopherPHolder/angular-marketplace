// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const recurringArea: AreaRegistration = {
  path: 'recurring',
  isForStaff: false,
  domains: [
    'home',
    'plans',
    'usage',
    'billing-runs',
    'dunning',
    'delivery-schedules',
    'boxes',
    'retention',
    'entitlements',
    'trials',
    'memberships',
    'revenue-schedules',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
