// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'plan',
    canMatch: [moduleGuard('marketing/plan')],
    data: { domainPermission: 'marketing.plan.view' },
    loadChildren: () =>
      import('@marketplace/marketing/plan/feature-shell').then((m) => m.routes),
  },
  {
    path: 'campaigns',
    canMatch: [moduleGuard('marketing/campaigns')],
    data: { domainPermission: 'marketing.campaigns.view' },
    loadChildren: () =>
      import('@marketplace/marketing/campaigns/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'landing-pages',
    canMatch: [moduleGuard('marketing/landing-pages')],
    data: { domainPermission: 'marketing.landing-pages.view' },
    loadChildren: () =>
      import('@marketplace/marketing/landing-pages/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'newsletters',
    canMatch: [moduleGuard('marketing/newsletters')],
    data: { domainPermission: 'marketing.newsletters.view' },
    loadChildren: () =>
      import('@marketplace/marketing/newsletters/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'customer-journeys',
    canMatch: [moduleGuard('marketing/customer-journeys')],
    data: { domainPermission: 'marketing.customer-journeys.view' },
    loadChildren: () =>
      import('@marketplace/marketing/customer-journeys/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'coupons',
    canMatch: [moduleGuard('marketing/coupons')],
    data: { domainPermission: 'marketing.coupons.view' },
    loadChildren: () =>
      import('@marketplace/marketing/coupons/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'contests',
    canMatch: [moduleGuard('marketing/contests')],
    data: { domainPermission: 'marketing.contests.view' },
    loadChildren: () =>
      import('@marketplace/marketing/contests/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'launches',
    canMatch: [moduleGuard('marketing/launches')],
    data: { domainPermission: 'marketing.launches.view' },
    loadChildren: () =>
      import('@marketplace/marketing/launches/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'partners',
    canMatch: [moduleGuard('marketing/partners')],
    loadChildren: () =>
      import('@marketplace/marketing/partners/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'creators',
    canMatch: [moduleGuard('marketing/creators')],
    data: { domainPermission: 'marketing.creators.view' },
    loadChildren: () =>
      import('@marketplace/marketing/creators/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'recommendations',
    canMatch: [moduleGuard('marketing/recommendations')],
    data: { domainPermission: 'marketing.recommendations.view' },
    loadChildren: () =>
      import('@marketplace/marketing/recommendations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'spin-and-win',
    canMatch: [moduleGuard('marketing/spin-and-win')],
    data: { domainPermission: 'marketing.spin-and-win.view' },
    loadChildren: () =>
      import('@marketplace/marketing/spin-and-win/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'price-comparison',
    canMatch: [moduleGuard('marketing/price-comparison')],
    data: { domainPermission: 'marketing.price-comparison.view' },
    loadChildren: () =>
      import('@marketplace/marketing/price-comparison/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'brand-kit',
    canMatch: [moduleGuard('marketing/brand-kit')],
    data: { domainPermission: 'marketing.brand-kit.view' },
    loadChildren: () =>
      import('@marketplace/marketing/brand-kit/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
