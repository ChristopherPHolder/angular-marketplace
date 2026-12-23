// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const qualityArea: AreaRegistration = {
  path: 'quality',
  isForStaff: true,
  domains: [
    'home',
    'inspection-plans',
    'incoming',
    'nonconformities',
    'corrective-actions',
    'audits-supplier',
    'lab-tests',
    'standards',
    'complaint-analysis',
    'batch-tracing',
    'authentication-lab',
    'photo-standards',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
