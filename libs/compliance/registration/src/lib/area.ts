// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const complianceArea: AreaRegistration = {
  path: 'compliance',
  isForStaff: true,
  domains: [
    'today',
    'recalls',
    'privacy-requests',
    'records',
    'retention',
    'product-safety',
    'name-checks',
    'data-incidents',
    'policies',
    'audits',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'compliance',
    {
      today: ['open-duties'],
      recalls: ['recall-notice'],
      'privacy-requests': ['privacy-requests-due'],
      retention: ['records-to-delete'],
      'product-safety': ['missing-certificates'],
      'name-checks': ['hits-to-check'],
      policies: ['policies-to-confirm'],
      audits: ['next-audit'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
