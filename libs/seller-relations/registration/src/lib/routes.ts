// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('seller-relations/home')],
    data: { domainPermission: 'seller-relations.home.view' },
    loadChildren: () =>
      import('@marketplace/seller-relations/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'recruitment',
    canMatch: [moduleGuard('seller-relations/recruitment')],
    data: { domainPermission: 'seller-relations.recruitment.view' },
    loadChildren: () =>
      import('@marketplace/seller-relations/recruitment/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'onboarding-program',
    canMatch: [moduleGuard('seller-relations/onboarding-program')],
    data: { domainPermission: 'seller-relations.onboarding-program.view' },
    loadChildren: () =>
      import(
        '@marketplace/seller-relations/onboarding-program/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'applications-review',
    canMatch: [moduleGuard('seller-relations/applications-review')],
    data: { domainPermission: 'seller-relations.applications-review.view' },
    loadChildren: () =>
      import(
        '@marketplace/seller-relations/applications-review/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'account-reviews',
    canMatch: [moduleGuard('seller-relations/account-reviews')],
    data: { domainPermission: 'seller-relations.account-reviews.view' },
    loadChildren: () =>
      import(
        '@marketplace/seller-relations/account-reviews/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'assortment-gaps',
    canMatch: [moduleGuard('seller-relations/assortment-gaps')],
    data: { domainPermission: 'seller-relations.assortment-gaps.view' },
    loadChildren: () =>
      import(
        '@marketplace/seller-relations/assortment-gaps/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'announcements-desk',
    canMatch: [moduleGuard('seller-relations/announcements-desk')],
    data: { domainPermission: 'seller-relations.announcements-desk.view' },
    loadChildren: () =>
      import(
        '@marketplace/seller-relations/announcements-desk/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'seller-tiers',
    canMatch: [moduleGuard('seller-relations/seller-tiers')],
    data: { domainPermission: 'seller-relations.seller-tiers.view' },
    loadChildren: () =>
      import('@marketplace/seller-relations/seller-tiers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'interventions',
    canMatch: [moduleGuard('seller-relations/interventions')],
    data: { domainPermission: 'seller-relations.interventions.view' },
    loadChildren: () =>
      import('@marketplace/seller-relations/interventions/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seller-surveys',
    canMatch: [moduleGuard('seller-relations/seller-surveys')],
    data: { domainPermission: 'seller-relations.seller-surveys.view' },
    loadChildren: () =>
      import('@marketplace/seller-relations/seller-surveys/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'managed-services',
    canMatch: [moduleGuard('seller-relations/managed-services')],
    data: { domainPermission: 'seller-relations.managed-services.view' },
    loadChildren: () =>
      import(
        '@marketplace/seller-relations/managed-services/feature-shell'
      ).then((m) => m.routes),
  },
  {
    path: 'expansion',
    canMatch: [moduleGuard('seller-relations/expansion')],
    data: { domainPermission: 'seller-relations.expansion.view' },
    loadChildren: () =>
      import('@marketplace/seller-relations/expansion/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
