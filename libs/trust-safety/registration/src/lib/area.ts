// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const trustSafetyArea: AreaRegistration = {
  path: 'trust-safety',
  isForStaff: true,
  domains: [
    'home',
    'notices',
    'statements-of-reasons',
    'appeals',
    'trader-checks',
    'listing-screening',
    'counterfeits',
    'product-recalls',
    'account-risk',
    'review-integrity',
    'transparency',
    'policy-lab',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
