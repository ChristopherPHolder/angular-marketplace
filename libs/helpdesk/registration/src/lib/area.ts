// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const helpdeskArea: AreaRegistration = {
  path: 'helpdesk',
  isForStaff: true,
  domains: [
    'home',
    'queues',
    'agents',
    'sla',
    'macros',
    'knowledge',
    'calls',
    'live-chat',
    'satisfaction',
    'escalations',
    'problem-records',
    'desk-settings',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
