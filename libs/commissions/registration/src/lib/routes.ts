// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('commissions/home')],
    data: { domainPermission: 'commissions.home.view' },
    loadChildren: () =>
      import('@marketplace/commissions/home/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'schedules',
    canMatch: [moduleGuard('commissions/schedules')],
    data: { domainPermission: 'commissions.schedules.view' },
    loadChildren: () =>
      import('@marketplace/commissions/schedules/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seller-plans',
    canMatch: [moduleGuard('commissions/seller-plans')],
    data: { domainPermission: 'commissions.seller-plans.view' },
    loadChildren: () =>
      import('@marketplace/commissions/seller-plans/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'listing-fees',
    canMatch: [moduleGuard('commissions/listing-fees')],
    data: { domainPermission: 'commissions.listing-fees.view' },
    loadChildren: () =>
      import('@marketplace/commissions/listing-fees/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'incentive-offers',
    canMatch: [moduleGuard('commissions/incentive-offers')],
    data: { domainPermission: 'commissions.incentive-offers.view' },
    loadChildren: () =>
      import('@marketplace/commissions/incentive-offers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seller-invoices',
    canMatch: [moduleGuard('commissions/seller-invoices')],
    data: { domainPermission: 'commissions.seller-invoices.view' },
    loadChildren: () =>
      import('@marketplace/commissions/seller-invoices/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'payout-runs',
    canMatch: [moduleGuard('commissions/payout-runs')],
    data: { domainPermission: 'commissions.payout-runs.view' },
    loadChildren: () =>
      import('@marketplace/commissions/payout-runs/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reserves-holds',
    canMatch: [moduleGuard('commissions/reserves-holds')],
    data: { domainPermission: 'commissions.reserves-holds.view' },
    loadChildren: () =>
      import('@marketplace/commissions/reserves-holds/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reconciliation',
    canMatch: [moduleGuard('commissions/reconciliation')],
    data: { domainPermission: 'commissions.reconciliation.view' },
    loadChildren: () =>
      import('@marketplace/commissions/reconciliation/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'tax-collection',
    canMatch: [moduleGuard('commissions/tax-collection')],
    data: { domainPermission: 'commissions.tax-collection.view' },
    loadChildren: () =>
      import('@marketplace/commissions/tax-collection/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'negotiated-terms',
    canMatch: [moduleGuard('commissions/negotiated-terms')],
    data: { domainPermission: 'commissions.negotiated-terms.view' },
    loadChildren: () =>
      import('@marketplace/commissions/negotiated-terms/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'revenue-planning',
    canMatch: [moduleGuard('commissions/revenue-planning')],
    data: { domainPermission: 'commissions.revenue-planning.view' },
    loadChildren: () =>
      import('@marketplace/commissions/revenue-planning/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
