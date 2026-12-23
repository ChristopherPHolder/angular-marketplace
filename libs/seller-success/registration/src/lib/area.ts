// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const sellerSuccessArea: AreaRegistration = {
  path: 'seller-success',
  isForStaff: false,
  domains: [
    'home',
    'account-health',
    'service-levels',
    'policy-center',
    'verification',
    'permits',
    'listing-quality',
    'growth-advisor',
    'academy',
    'holidays',
    'seller-support',
    'fee-estimator',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
