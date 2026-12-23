// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('quoting/home')],
    data: { domainPermission: 'quoting.home.view' },
    loadChildren: () =>
      import('@marketplace/quoting/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'configurator',
    canMatch: [moduleGuard('quoting/configurator')],
    data: { domainPermission: 'quoting.configurator.view' },
    loadChildren: () =>
      import('@marketplace/quoting/configurator/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'templates',
    canMatch: [moduleGuard('quoting/templates')],
    data: { domainPermission: 'quoting.templates.view' },
    loadChildren: () =>
      import('@marketplace/quoting/templates/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'negotiations',
    canMatch: [moduleGuard('quoting/negotiations')],
    data: { domainPermission: 'quoting.negotiations.view' },
    loadChildren: () =>
      import('@marketplace/quoting/negotiations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'deal-desk',
    canMatch: [moduleGuard('quoting/deal-desk')],
    data: { domainPermission: 'quoting.deal-desk.view' },
    loadChildren: () =>
      import('@marketplace/quoting/deal-desk/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'bundles',
    canMatch: [moduleGuard('quoting/bundles')],
    data: { domainPermission: 'quoting.bundles.view' },
    loadChildren: () =>
      import('@marketplace/quoting/bundles/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'opportunities',
    canMatch: [moduleGuard('quoting/opportunities')],
    data: { domainPermission: 'quoting.opportunities.view' },
    loadChildren: () =>
      import('@marketplace/quoting/opportunities/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'territories',
    canMatch: [moduleGuard('quoting/territories')],
    data: { domainPermission: 'quoting.territories.view' },
    loadChildren: () =>
      import('@marketplace/quoting/territories/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'quotas',
    canMatch: [moduleGuard('quoting/quotas')],
    data: { domainPermission: 'quoting.quotas.view' },
    loadChildren: () =>
      import('@marketplace/quoting/quotas/feature-shell').then((m) => m.routes),
  },
  {
    path: 'incentives',
    canMatch: [moduleGuard('quoting/incentives')],
    data: { domainPermission: 'quoting.incentives.view' },
    loadChildren: () =>
      import('@marketplace/quoting/incentives/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'renewals',
    canMatch: [moduleGuard('quoting/renewals')],
    data: { domainPermission: 'quoting.renewals.view' },
    loadChildren: () =>
      import('@marketplace/quoting/renewals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'order-conversion',
    canMatch: [moduleGuard('quoting/order-conversion')],
    data: { domainPermission: 'quoting.order-conversion.view' },
    loadChildren: () =>
      import('@marketplace/quoting/order-conversion/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
