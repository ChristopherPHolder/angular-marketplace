import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Accounts, what moves through them, and what is left.
 * Only for people with `treasury.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/home'),
      permissionGuard('treasury.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Bank accounts',
        resolve: { page: pageLayout('treasury/home/bank-accounts') },
        loadComponent: async () =>
          (await import('@marketplace/treasury/home/feature-bank-accounts'))
            .BankAccountsPage,
      },
      {
        path: 'bank-account/:id',
        title: 'Bank account',
        resolve: { page: pageLayout('treasury/home/bank-account') },
        loadComponent: async () =>
          (await import('@marketplace/treasury/home/feature-bank-account'))
            .BankAccountPage,
      },
      {
        path: 'open-a-bank-account',
        title: 'Open a bank account',
        resolve: { page: pageLayout('treasury/home/open-a-bank-account') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/home/feature-open-a-bank-account'
            )
          ).OpenABankAccountPage,
      },
      {
        path: 'cash-position',
        title: 'Cash position',
        resolve: { page: pageLayout('treasury/home/cash-position') },
        loadComponent: async () =>
          (await import('@marketplace/treasury/home/feature-cash-position'))
            .CashPositionPage,
      },
      {
        path: 'move-money',
        title: 'Move money',
        resolve: { page: pageLayout('treasury/home/move-money') },
        loadComponent: async () =>
          (await import('@marketplace/treasury/home/feature-move-money'))
            .MoveMoneyPage,
      },
    ],
  },
];
