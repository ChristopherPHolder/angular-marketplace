// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'today',
    canMatch: [moduleGuard('finance/today')],
    data: { domainPermission: 'finance.today.view' },
    loadChildren: () =>
      import('@marketplace/finance/today/feature-shell').then((m) => m.routes),
  },
  {
    path: 'ledger',
    canMatch: [moduleGuard('finance/ledger')],
    data: { domainPermission: 'finance.ledger.view' },
    loadChildren: () =>
      import('@marketplace/finance/ledger/feature-shell').then((m) => m.routes),
  },
  {
    path: 'accounts',
    canMatch: [moduleGuard('finance/accounts')],
    data: { domainPermission: 'finance.accounts.view' },
    loadChildren: () =>
      import('@marketplace/finance/accounts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'bank-matching',
    canMatch: [moduleGuard('finance/bank-matching')],
    data: { domainPermission: 'finance.bank-matching.view' },
    loadChildren: () =>
      import('@marketplace/finance/bank-matching/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'receivables',
    canMatch: [moduleGuard('finance/receivables')],
    data: { domainPermission: 'finance.receivables.view' },
    loadChildren: () =>
      import('@marketplace/finance/receivables/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'reminders',
    canMatch: [moduleGuard('finance/reminders')],
    data: { domainPermission: 'finance.reminders.view' },
    loadChildren: () =>
      import('@marketplace/finance/reminders/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'payables',
    canMatch: [moduleGuard('finance/payables')],
    data: { domainPermission: 'finance.payables.view' },
    loadChildren: () =>
      import('@marketplace/finance/payables/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'month-end',
    canMatch: [moduleGuard('finance/month-end')],
    data: { domainPermission: 'finance.month-end.view' },
    loadChildren: () =>
      import('@marketplace/finance/month-end/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'tax-returns',
    canMatch: [moduleGuard('finance/tax-returns')],
    data: { domainPermission: 'finance.tax-returns.view' },
    loadChildren: () =>
      import('@marketplace/finance/tax-returns/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'budgets',
    canMatch: [moduleGuard('finance/budgets')],
    data: { domainPermission: 'finance.budgets.view' },
    loadChildren: () =>
      import('@marketplace/finance/budgets/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
