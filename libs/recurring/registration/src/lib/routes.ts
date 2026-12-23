// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('recurring/home')],
    data: { domainPermission: 'recurring.home.view' },
    loadChildren: () =>
      import('@marketplace/recurring/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'plans',
    canMatch: [moduleGuard('recurring/plans')],
    data: { domainPermission: 'recurring.plans.view' },
    loadChildren: () =>
      import('@marketplace/recurring/plans/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'usage',
    canMatch: [moduleGuard('recurring/usage')],
    data: { domainPermission: 'recurring.usage.view' },
    loadChildren: () =>
      import('@marketplace/recurring/usage/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'billing-runs',
    canMatch: [moduleGuard('recurring/billing-runs')],
    data: { domainPermission: 'recurring.billing-runs.view' },
    loadChildren: () =>
      import('@marketplace/recurring/billing-runs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'dunning',
    canMatch: [moduleGuard('recurring/dunning')],
    data: { domainPermission: 'recurring.dunning.view' },
    loadChildren: () =>
      import('@marketplace/recurring/dunning/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'delivery-schedules',
    canMatch: [moduleGuard('recurring/delivery-schedules')],
    data: { domainPermission: 'recurring.delivery-schedules.view' },
    loadChildren: () =>
      import('@marketplace/recurring/delivery-schedules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'boxes',
    canMatch: [moduleGuard('recurring/boxes')],
    data: { domainPermission: 'recurring.boxes.view' },
    loadChildren: () =>
      import('@marketplace/recurring/boxes/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'retention',
    canMatch: [moduleGuard('recurring/retention')],
    data: { domainPermission: 'recurring.retention.view' },
    loadChildren: () =>
      import('@marketplace/recurring/retention/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'entitlements',
    canMatch: [moduleGuard('recurring/entitlements')],
    data: { domainPermission: 'recurring.entitlements.view' },
    loadChildren: () =>
      import('@marketplace/recurring/entitlements/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'trials',
    canMatch: [moduleGuard('recurring/trials')],
    data: { domainPermission: 'recurring.trials.view' },
    loadChildren: () =>
      import('@marketplace/recurring/trials/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'memberships',
    canMatch: [moduleGuard('recurring/memberships')],
    data: { domainPermission: 'recurring.memberships.view' },
    loadChildren: () =>
      import('@marketplace/recurring/memberships/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'revenue-schedules',
    canMatch: [moduleGuard('recurring/revenue-schedules')],
    data: { domainPermission: 'recurring.revenue-schedules.view' },
    loadChildren: () =>
      import('@marketplace/recurring/revenue-schedules/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
