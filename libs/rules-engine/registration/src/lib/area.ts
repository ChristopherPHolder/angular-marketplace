// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const rulesEngineArea: AreaRegistration = {
  path: 'rules-engine',
  isForStaff: true,
  domains: [
    'home',
    'fact-models',
    'simulation',
    'rule-approvals',
    'rule-releases',
    'eligibility',
    'fees-rules',
    'limits',
    'routing-rules',
    'notifications-logic',
    'rule-library',
    'decision-log',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
