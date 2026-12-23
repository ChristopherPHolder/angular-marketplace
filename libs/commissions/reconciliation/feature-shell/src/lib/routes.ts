import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Bank lines and payments, matched up.
 * Only for people with `commissions.reconciliation.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/reconciliation'),
      permissionGuard('commissions.reconciliation.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Provider transactions',
        resolve: {
          page: pageLayout('commissions/reconciliation/provider-transactions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reconciliation/feature-provider-transactions'
            )
          ).ProviderTransactionsPage,
      },
      {
        path: 'transaction-match/:id',
        title: 'Transaction match',
        resolve: {
          page: pageLayout('commissions/reconciliation/transaction-match'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reconciliation/feature-transaction-match'
            )
          ).TransactionMatchPage,
      },
      {
        path: 'match-by-hand',
        title: 'Match by hand',
        resolve: {
          page: pageLayout('commissions/reconciliation/match-by-hand'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reconciliation/feature-match-by-hand'
            )
          ).MatchByHandPage,
      },
      {
        path: 'unmatched-money',
        title: 'Unmatched money',
        resolve: {
          page: pageLayout('commissions/reconciliation/unmatched-money'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reconciliation/feature-unmatched-money'
            )
          ).UnmatchedMoneyPage,
      },
      {
        path: 'import-a-settlement-file',
        title: 'Import a settlement file',
        resolve: {
          page: pageLayout(
            'commissions/reconciliation/import-a-settlement-file',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/reconciliation/feature-import-a-settlement-file'
            )
          ).ImportASettlementFilePage,
      },
    ],
  },
];
