// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('treasury/home')],
    data: { domainPermission: 'treasury.home.view' },
    loadChildren: () =>
      import('@marketplace/treasury/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'cash-forecast',
    canMatch: [moduleGuard('treasury/cash-forecast')],
    data: { domainPermission: 'treasury.cash-forecast.view' },
    loadChildren: () =>
      import('@marketplace/treasury/cash-forecast/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'payment-approvals',
    canMatch: [moduleGuard('treasury/payment-approvals')],
    data: { domainPermission: 'treasury.payment-approvals.view' },
    loadChildren: () =>
      import('@marketplace/treasury/payment-approvals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'credit-risk',
    canMatch: [moduleGuard('treasury/credit-risk')],
    data: { domainPermission: 'treasury.credit-risk.view' },
    loadChildren: () =>
      import('@marketplace/treasury/credit-risk/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'collections-agency',
    canMatch: [moduleGuard('treasury/collections-agency')],
    data: { domainPermission: 'treasury.collections-agency.view' },
    loadChildren: () =>
      import('@marketplace/treasury/collections-agency/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'chargebacks',
    canMatch: [moduleGuard('treasury/chargebacks')],
    data: { domainPermission: 'treasury.chargebacks.view' },
    loadChildren: () =>
      import('@marketplace/treasury/chargebacks/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'payment-providers',
    canMatch: [moduleGuard('treasury/payment-providers')],
    data: { domainPermission: 'treasury.payment-providers.view' },
    loadChildren: () =>
      import('@marketplace/treasury/payment-providers/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'loans',
    canMatch: [moduleGuard('treasury/loans')],
    data: { domainPermission: 'treasury.loans.view' },
    loadChildren: () =>
      import('@marketplace/treasury/loans/feature-shell').then((m) => m.routes),
  },
  {
    path: 'guarantees',
    canMatch: [moduleGuard('treasury/guarantees')],
    data: { domainPermission: 'treasury.guarantees.view' },
    loadChildren: () =>
      import('@marketplace/treasury/guarantees/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'currency-conversion',
    canMatch: [moduleGuard('treasury/currency-conversion')],
    data: { domainPermission: 'treasury.currency-conversion.view' },
    loadChildren: () =>
      import('@marketplace/treasury/currency-conversion/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'fraud-payments',
    canMatch: [moduleGuard('treasury/fraud-payments')],
    data: { domainPermission: 'treasury.fraud-payments.view' },
    loadChildren: () =>
      import('@marketplace/treasury/fraud-payments/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'period-close',
    canMatch: [moduleGuard('treasury/period-close')],
    data: { domainPermission: 'treasury.period-close.view' },
    loadChildren: () =>
      import('@marketplace/treasury/period-close/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
