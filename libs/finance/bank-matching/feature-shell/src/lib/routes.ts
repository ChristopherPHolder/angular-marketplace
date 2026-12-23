import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Saying which payment belongs to which invoice.
 * Only for people with `finance.bank-matching.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('finance/bank-matching'),
      permissionGuard('finance.bank-matching.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Bank transactions',
        resolve: {
          page: pageLayout('finance/bank-matching/bank-transactions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/bank-matching/feature-bank-transactions'
            )
          ).BankTransactionsPage,
      },
      {
        path: 'match-a-payment',
        title: 'Match a payment',
        resolve: { page: pageLayout('finance/bank-matching/match-a-payment') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/finance/bank-matching/feature-match-a-payment'
            )
          ).MatchAPaymentPage,
      },
    ],
  },
];
