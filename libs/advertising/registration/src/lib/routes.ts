// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'campaigns',
    canMatch: [moduleGuard('advertising/campaigns')],
    data: { domainPermission: 'advertising.campaigns.view' },
    loadChildren: () =>
      import('@marketplace/advertising/campaigns/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'boosts',
    canMatch: [moduleGuard('advertising/boosts')],
    data: { domainPermission: 'advertising.boosts.view' },
    loadChildren: () =>
      import('@marketplace/advertising/boosts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'creatives',
    canMatch: [moduleGuard('advertising/creatives')],
    data: { domainPermission: 'advertising.creatives.view' },
    loadChildren: () =>
      import('@marketplace/advertising/creatives/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'budgets',
    canMatch: [moduleGuard('advertising/budgets')],
    data: { domainPermission: 'advertising.budgets.view' },
    loadChildren: () =>
      import('@marketplace/advertising/budgets/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reports',
    canMatch: [moduleGuard('advertising/reports')],
    data: { domainPermission: 'advertising.reports.view' },
    loadChildren: () =>
      import('@marketplace/advertising/reports/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
