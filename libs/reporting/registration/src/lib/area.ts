// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const reportingArea: AreaRegistration = {
  path: 'reporting',
  isForStaff: true,
  domains: [
    'home',
    'builder',
    'dashboards-studio',
    'schedules',
    'data-exports',
    'data-sources',
    'metric-definitions',
    'targets',
    'alerts-on-data',
    'commentary',
    'statements-pack',
    'access-to-data',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
