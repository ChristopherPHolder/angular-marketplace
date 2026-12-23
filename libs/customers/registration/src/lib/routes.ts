// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('customers/today')],
    data: { domainPermission: 'customers.today.view' },
    loadChildren: () =>
      import('@marketplace/customers/today/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'timelines',
    canMatch: [moduleGuard('customers/timelines')],
    data: { domainPermission: 'customers.timelines.view' },
    loadChildren: () =>
      import('@marketplace/customers/timelines/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'segments',
    canMatch: [moduleGuard('customers/segments')],
    data: { domainPermission: 'customers.segments.view' },
    loadChildren: () =>
      import('@marketplace/customers/segments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'follow-ups',
    canMatch: [moduleGuard('customers/follow-ups')],
    data: { domainPermission: 'customers.follow-ups.view' },
    loadChildren: () =>
      import('@marketplace/customers/follow-ups/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'calls',
    canMatch: [moduleGuard('customers/calls')],
    data: { domainPermission: 'customers.calls.view' },
    loadChildren: () =>
      import('@marketplace/customers/calls/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'win-back',
    canMatch: [moduleGuard('customers/win-back')],
    data: { domainPermission: 'customers.win-back.view' },
    loadChildren: () =>
      import('@marketplace/customers/win-back/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'key-accounts',
    canMatch: [moduleGuard('customers/key-accounts')],
    data: { domainPermission: 'customers.key-accounts.view' },
    loadChildren: () =>
      import('@marketplace/customers/key-accounts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'goodwill',
    canMatch: [moduleGuard('customers/goodwill')],
    data: { domainPermission: 'customers.goodwill.view' },
    loadChildren: () =>
      import('@marketplace/customers/goodwill/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'portfolios',
    canMatch: [moduleGuard('customers/portfolios')],
    data: { domainPermission: 'customers.portfolios.view' },
    loadChildren: () =>
      import('@marketplace/customers/portfolios/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'letters',
    canMatch: [moduleGuard('customers/letters')],
    data: { domainPermission: 'customers.letters.view' },
    loadChildren: () =>
      import('@marketplace/customers/letters/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
