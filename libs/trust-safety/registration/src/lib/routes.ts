// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('trust-safety/home')],
    data: { domainPermission: 'trust-safety.home.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'notices',
    canMatch: [moduleGuard('trust-safety/notices')],
    data: { domainPermission: 'trust-safety.notices.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/notices/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'statements-of-reasons',
    canMatch: [moduleGuard('trust-safety/statements-of-reasons')],
    data: { domainPermission: 'trust-safety.statements-of-reasons.view' },
    loadChildren: () =>
      import(
        '@marketplace/trust-safety/statements-of-reasons/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'appeals',
    canMatch: [moduleGuard('trust-safety/appeals')],
    data: { domainPermission: 'trust-safety.appeals.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/appeals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'trader-checks',
    canMatch: [moduleGuard('trust-safety/trader-checks')],
    data: { domainPermission: 'trust-safety.trader-checks.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/trader-checks/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing-screening',
    canMatch: [moduleGuard('trust-safety/listing-screening')],
    data: { domainPermission: 'trust-safety.listing-screening.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/listing-screening/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'counterfeits',
    canMatch: [moduleGuard('trust-safety/counterfeits')],
    data: { domainPermission: 'trust-safety.counterfeits.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/counterfeits/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'product-recalls',
    canMatch: [moduleGuard('trust-safety/product-recalls')],
    data: { domainPermission: 'trust-safety.product-recalls.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/product-recalls/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'account-risk',
    canMatch: [moduleGuard('trust-safety/account-risk')],
    data: { domainPermission: 'trust-safety.account-risk.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/account-risk/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'review-integrity',
    canMatch: [moduleGuard('trust-safety/review-integrity')],
    data: { domainPermission: 'trust-safety.review-integrity.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/review-integrity/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'transparency',
    canMatch: [moduleGuard('trust-safety/transparency')],
    data: { domainPermission: 'trust-safety.transparency.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/transparency/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'policy-lab',
    canMatch: [moduleGuard('trust-safety/policy-lab')],
    data: { domainPermission: 'trust-safety.policy-lab.view' },
    loadChildren: () =>
      import('@marketplace/trust-safety/policy-lab/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
