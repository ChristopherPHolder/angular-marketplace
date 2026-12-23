// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const automationArea: AreaRegistration = {
  path: 'automation',
  isForStaff: true,
  domains: [
    'home',
    'workflows',
    'templates',
    'runs',
    'approvals',
    'schedules',
    'decision-tables',
    'connectors',
    'data-flows',
    'robots',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'automation',
    {
      home: ['time-saved'],
      runs: ['failed-runs'],
      approvals: ['my-approvals'],
      schedules: ['next-runs'],
      connectors: ['connector-health'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
