import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Money: the records of the market.
 * Only for people with `records.money.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'money',
  entries: [
    {
      kind: 'payment',
      path: 'payments',
      page: 'payment-record',
      label: 'Payment',
      labelMany: 'Payments',
    },
    {
      kind: 'payout',
      path: 'payouts',
      page: 'payout-record',
      label: 'Payout',
      labelMany: 'Payouts',
    },
    {
      kind: 'ledger-account',
      path: 'ledger-accounts',
      page: 'ledger-account-record',
      label: 'Account in the books',
      labelMany: 'Accounts in the books',
    },
    {
      kind: 'ledger-entry',
      path: 'ledger-entries',
      page: 'ledger-entry-record',
      label: 'Entry',
      labelMany: 'Entries',
    },
    {
      kind: 'bank-transaction',
      path: 'bank-transactions',
      page: 'bank-transaction-record',
      label: 'Bank movement',
      labelMany: 'Bank movements',
    },
    {
      kind: 'budget',
      path: 'budgets',
      page: 'budget-record',
      label: 'Budget',
      labelMany: 'Budgets',
    },
    {
      kind: 'cover',
      path: 'covers',
      page: 'cover-record',
      label: 'Cover',
      labelMany: 'Covers',
    },
    {
      kind: 'report',
      path: 'reports',
      page: 'report-record',
      label: 'Report',
      labelMany: 'Reports',
    },
  ],
});
