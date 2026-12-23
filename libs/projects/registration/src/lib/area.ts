// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const projectsArea: AreaRegistration = {
  path: 'projects',
  isForStaff: true,
  domains: [
    'home',
    'boards',
    'milestones',
    'resources',
    'time-on-projects',
    'risks',
    'change-requests',
    'project-budgets',
    'meetings',
    'templates',
    'vendors-on-projects',
    'lessons',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
