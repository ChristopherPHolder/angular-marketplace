import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money: the records of the market.
 * Only for people with `records.money.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.money.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'payments' },
      {
        path: 'payments',
        title: 'Payments',
        resolve: { page: pageLayout('records/money/payments') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-payments'))
            .PaymentsPage,
      },
      {
        path: 'payments/:id',
        title: 'Payment',
        resolve: { page: pageLayout('records/money/payment-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-payment-record'))
            .PaymentRecordPage,
      },
      {
        path: 'payouts',
        title: 'Payouts',
        resolve: { page: pageLayout('records/money/payouts') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-payouts'))
            .PayoutsPage,
      },
      {
        path: 'payouts/:id',
        title: 'Payout',
        resolve: { page: pageLayout('records/money/payout-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-payout-record'))
            .PayoutRecordPage,
      },
      {
        path: 'ledger-accounts',
        title: 'Accounts in the books',
        resolve: { page: pageLayout('records/money/ledger-accounts') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-ledger-accounts'))
            .LedgerAccountsPage,
      },
      {
        path: 'ledger-accounts/:id',
        title: 'Account in the books',
        resolve: { page: pageLayout('records/money/ledger-account-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/money/feature-ledger-account-record'
            )
          ).LedgerAccountRecordPage,
      },
      {
        path: 'ledger-entries',
        title: 'Entries',
        resolve: { page: pageLayout('records/money/ledger-entries') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-ledger-entries'))
            .LedgerEntriesPage,
      },
      {
        path: 'ledger-entries/:id',
        title: 'Entry',
        resolve: { page: pageLayout('records/money/ledger-entry-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/money/feature-ledger-entry-record'
            )
          ).LedgerEntryRecordPage,
      },
      {
        path: 'bank-transactions',
        title: 'Bank movements',
        resolve: { page: pageLayout('records/money/bank-transactions') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-bank-transactions'))
            .BankTransactionsPage,
      },
      {
        path: 'bank-transactions/:id',
        title: 'Bank movement',
        resolve: { page: pageLayout('records/money/bank-transaction-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/money/feature-bank-transaction-record'
            )
          ).BankTransactionRecordPage,
      },
      {
        path: 'budgets',
        title: 'Budgets',
        resolve: { page: pageLayout('records/money/budgets') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-budgets'))
            .BudgetsPage,
      },
      {
        path: 'budgets/:id',
        title: 'Budget',
        resolve: { page: pageLayout('records/money/budget-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-budget-record'))
            .BudgetRecordPage,
      },
      {
        path: 'covers',
        title: 'Covers',
        resolve: { page: pageLayout('records/money/covers') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-covers'))
            .CoversPage,
      },
      {
        path: 'covers/:id',
        title: 'Cover',
        resolve: { page: pageLayout('records/money/cover-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-cover-record'))
            .CoverRecordPage,
      },
      {
        path: 'reports',
        title: 'Reports',
        resolve: { page: pageLayout('records/money/reports') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-reports'))
            .ReportsPage,
      },
      {
        path: 'reports/:id',
        title: 'Report',
        resolve: { page: pageLayout('records/money/report-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/money/feature-report-record'))
            .ReportRecordPage,
      },
    ],
  },
];
