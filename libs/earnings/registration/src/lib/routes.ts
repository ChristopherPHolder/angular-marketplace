// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'balance',
    canMatch: [moduleGuard('earnings/balance')],
    data: { domainPermission: 'earnings.balance.view' },
    loadChildren: () =>
      import('@marketplace/earnings/balance/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'payouts',
    canMatch: [moduleGuard('earnings/payouts')],
    data: { domainPermission: 'earnings.payouts.view' },
    loadChildren: () =>
      import('@marketplace/earnings/payouts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'fees',
    canMatch: [moduleGuard('earnings/fees')],
    data: { domainPermission: 'earnings.fees.view' },
    loadChildren: () =>
      import('@marketplace/earnings/fees/feature-shell').then((m) => m.routes),
  },
  {
    path: 'statements',
    canMatch: [moduleGuard('earnings/statements')],
    data: { domainPermission: 'earnings.statements.view' },
    loadChildren: () =>
      import('@marketplace/earnings/statements/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'tax-reports',
    canMatch: [moduleGuard('earnings/tax-reports')],
    data: { domainPermission: 'earnings.tax-reports.view' },
    loadChildren: () =>
      import('@marketplace/earnings/tax-reports/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'seller-credit',
    canMatch: [moduleGuard('earnings/seller-credit')],
    data: { domainPermission: 'earnings.seller-credit.view' },
    loadChildren: () =>
      import('@marketplace/earnings/seller-credit/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
