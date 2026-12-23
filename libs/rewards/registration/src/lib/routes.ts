// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('rewards/home')],
    data: { domainPermission: 'rewards.home.view' },
    loadChildren: () =>
      import('@marketplace/rewards/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'earning-rules',
    canMatch: [moduleGuard('rewards/earning-rules')],
    data: { domainPermission: 'rewards.earning-rules.view' },
    loadChildren: () =>
      import('@marketplace/rewards/earning-rules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'catalog-of-rewards',
    canMatch: [moduleGuard('rewards/catalog-of-rewards')],
    data: { domainPermission: 'rewards.catalog-of-rewards.view' },
    loadChildren: () =>
      import('@marketplace/rewards/catalog-of-rewards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'redemptions',
    canMatch: [moduleGuard('rewards/redemptions')],
    data: { domainPermission: 'rewards.redemptions.view' },
    loadChildren: () =>
      import('@marketplace/rewards/redemptions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'tiers-program',
    canMatch: [moduleGuard('rewards/tiers-program')],
    data: { domainPermission: 'rewards.tiers-program.view' },
    loadChildren: () =>
      import('@marketplace/rewards/tiers-program/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'challenges',
    canMatch: [moduleGuard('rewards/challenges')],
    data: { domainPermission: 'rewards.challenges.view' },
    loadChildren: () =>
      import('@marketplace/rewards/challenges/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'referral-program',
    canMatch: [moduleGuard('rewards/referral-program')],
    data: { domainPermission: 'rewards.referral-program.view' },
    loadChildren: () =>
      import('@marketplace/rewards/referral-program/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'partner-rewards',
    canMatch: [moduleGuard('rewards/partner-rewards')],
    data: { domainPermission: 'rewards.partner-rewards.view' },
    loadChildren: () =>
      import('@marketplace/rewards/partner-rewards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'store-credit',
    canMatch: [moduleGuard('rewards/store-credit')],
    data: { domainPermission: 'rewards.store-credit.view' },
    loadChildren: () =>
      import('@marketplace/rewards/store-credit/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'gift-programs',
    canMatch: [moduleGuard('rewards/gift-programs')],
    data: { domainPermission: 'rewards.gift-programs.view' },
    loadChildren: () =>
      import('@marketplace/rewards/gift-programs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'birthdays',
    canMatch: [moduleGuard('rewards/birthdays')],
    data: { domainPermission: 'rewards.birthdays.view' },
    loadChildren: () =>
      import('@marketplace/rewards/birthdays/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'program-terms',
    canMatch: [moduleGuard('rewards/program-terms')],
    data: { domainPermission: 'rewards.program-terms.view' },
    loadChildren: () =>
      import('@marketplace/rewards/program-terms/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
