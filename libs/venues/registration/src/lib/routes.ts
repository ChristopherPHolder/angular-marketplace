// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('venues/home')],
    data: { domainPermission: 'venues.home.view' },
    loadChildren: () =>
      import('@marketplace/venues/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'events',
    canMatch: [moduleGuard('venues/events')],
    data: { domainPermission: 'venues.events.view' },
    loadChildren: () =>
      import('@marketplace/venues/events/feature-shell').then((m) => m.routes),
  },
  {
    path: 'halls',
    canMatch: [moduleGuard('venues/halls')],
    data: { domainPermission: 'venues.halls.view' },
    loadChildren: () =>
      import('@marketplace/venues/halls/feature-shell').then((m) => m.routes),
  },
  {
    path: 'price-plans',
    canMatch: [moduleGuard('venues/price-plans')],
    data: { domainPermission: 'venues.price-plans.view' },
    loadChildren: () =>
      import('@marketplace/venues/price-plans/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'holds',
    canMatch: [moduleGuard('venues/holds')],
    data: { domainPermission: 'venues.holds.view' },
    loadChildren: () =>
      import('@marketplace/venues/holds/feature-shell').then((m) => m.routes),
  },
  {
    path: 'guest-lists',
    canMatch: [moduleGuard('venues/guest-lists')],
    data: { domainPermission: 'venues.guest-lists.view' },
    loadChildren: () =>
      import('@marketplace/venues/guest-lists/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'box-office',
    canMatch: [moduleGuard('venues/box-office')],
    data: { domainPermission: 'venues.box-office.view' },
    loadChildren: () =>
      import('@marketplace/venues/box-office/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'entry',
    canMatch: [moduleGuard('venues/entry')],
    data: { domainPermission: 'venues.entry.view' },
    loadChildren: () =>
      import('@marketplace/venues/entry/feature-shell').then((m) => m.routes),
  },
  {
    path: 'programs',
    canMatch: [moduleGuard('venues/programs')],
    data: { domainPermission: 'venues.programs.view' },
    loadChildren: () =>
      import('@marketplace/venues/programs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'speakers',
    canMatch: [moduleGuard('venues/speakers')],
    data: { domainPermission: 'venues.speakers.view' },
    loadChildren: () =>
      import('@marketplace/venues/speakers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'crew',
    canMatch: [moduleGuard('venues/crew')],
    data: { domainPermission: 'venues.crew.view' },
    loadChildren: () =>
      import('@marketplace/venues/crew/feature-shell').then((m) => m.routes),
  },
  {
    path: 'exhibitors',
    canMatch: [moduleGuard('venues/exhibitors')],
    data: { domainPermission: 'venues.exhibitors.view' },
    loadChildren: () =>
      import('@marketplace/venues/exhibitors/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seasons',
    canMatch: [moduleGuard('venues/seasons')],
    data: { domainPermission: 'venues.seasons.view' },
    loadChildren: () =>
      import('@marketplace/venues/seasons/feature-shell').then((m) => m.routes),
  },
  {
    path: 'resale',
    canMatch: [moduleGuard('venues/resale')],
    loadChildren: () =>
      import('@marketplace/venues/resale/feature-shell').then((m) => m.routes),
  },
];
