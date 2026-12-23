// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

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
  widgets: widgetsOf(
    'rewards',
    {
      home: ['points-liability', 'active-members', 'redemptions-today'],
      'earning-rules': ['cost-of-points', 'top-action', 'upcoming-bonus'],
      'catalog-of-rewards': ['most-wanted', 'stock-of-rewards', 'new-rewards'],
      redemptions: ['pending', 'unusual-activity', 'average-value'],
      'tiers-program': ['near-next-level', 'downgrades', 'perk-use'],
      challenges: ['joined-today', 'completions', 'ending-soon'],
      'referral-program': ['top-advocates', 'pending-rewards', 'fraud-flags'],
      'partner-rewards': ['points-in', 'points-out', 'due-amount'],
      'store-credit': ['unused-credit', 'issued-today', 'breakage'],
      'gift-programs': ['unopened-gifts', 'budget-used', 'popular-choice'],
      birthdays: ['celebrating-today', 'redeemed', 'cost'],
      'program-terms': ['unaccepted', 'next-change', 'complaints'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
