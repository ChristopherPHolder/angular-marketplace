// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const catalogOpsArea: AreaRegistration = {
  path: 'catalog-ops',
  isForStaff: false,
  domains: [
    'home',
    'feeds',
    'matching',
    'offers',
    'variants',
    'attribute-mapping',
    'media-intake',
    'content-enrichment',
    'identifiers',
    'brand-registry',
    'lifecycle',
    'validation-rules',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
