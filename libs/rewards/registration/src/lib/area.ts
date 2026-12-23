// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';

export const rewardsArea: AreaRegistration = {
  path: 'rewards',
  isForStaff: true,
  domains: [
    'home',
    'earning-rules',
    'catalog-of-rewards',
    'redemptions',
    'tiers-program',
    'challenges',
    'referral-program',
    'partner-rewards',
    'store-credit',
    'gift-programs',
    'birthdays',
    'program-terms',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: [],
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
