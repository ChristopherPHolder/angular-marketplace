// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('sourcing/home')],
    data: { domainPermission: 'sourcing.home.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'requests-for-information',
    canMatch: [moduleGuard('sourcing/requests-for-information')],
    data: { domainPermission: 'sourcing.requests-for-information.view' },
    loadChildren: () =>
      import(
        '@marketplace/sourcing/requests-for-information/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'requests-for-proposal',
    canMatch: [moduleGuard('sourcing/requests-for-proposal')],
    data: { domainPermission: 'sourcing.requests-for-proposal.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/requests-for-proposal/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reverse-auctions',
    canMatch: [moduleGuard('sourcing/reverse-auctions')],
    data: { domainPermission: 'sourcing.reverse-auctions.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/reverse-auctions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supplier-discovery',
    canMatch: [moduleGuard('sourcing/supplier-discovery')],
    data: { domainPermission: 'sourcing.supplier-discovery.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/supplier-discovery/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'qualification',
    canMatch: [moduleGuard('sourcing/qualification')],
    data: { domainPermission: 'sourcing.qualification.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/qualification/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'scorecards',
    canMatch: [moduleGuard('sourcing/scorecards')],
    data: { domainPermission: 'sourcing.scorecards.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/scorecards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'awards',
    canMatch: [moduleGuard('sourcing/awards')],
    data: { domainPermission: 'sourcing.awards.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/awards/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'category-plans',
    canMatch: [moduleGuard('sourcing/category-plans')],
    data: { domainPermission: 'sourcing.category-plans.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/category-plans/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supplier-portal',
    canMatch: [moduleGuard('sourcing/supplier-portal')],
    data: { domainPermission: 'sourcing.supplier-portal.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/supplier-portal/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'supplier-changes',
    canMatch: [moduleGuard('sourcing/supplier-changes')],
    data: { domainPermission: 'sourcing.supplier-changes.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/supplier-changes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'spend-analysis',
    canMatch: [moduleGuard('sourcing/spend-analysis')],
    data: { domainPermission: 'sourcing.spend-analysis.view' },
    loadChildren: () =>
      import('@marketplace/sourcing/spend-analysis/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
