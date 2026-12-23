import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the store credit of a page show.
 * Only for people with `rewards.store-credit.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/store-credit'),
      permissionGuard('rewards.store-credit.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Credit balances',
        resolve: { page: pageLayout('rewards/store-credit/credit-balances') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/store-credit/feature-credit-balances'
            )
          ).CreditBalancesPage,
      },
      {
        path: 'credit-account/:id',
        title: 'Credit account',
        resolve: { page: pageLayout('rewards/store-credit/credit-account') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/store-credit/feature-credit-account'
            )
          ).CreditAccountPage,
      },
      {
        path: 'issue-store-credit',
        title: 'Issue store credit',
        resolve: {
          page: pageLayout('rewards/store-credit/issue-store-credit'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/store-credit/feature-issue-store-credit'
            )
          ).IssueStoreCreditPage,
      },
      {
        path: 'credit-liability',
        title: 'Credit liability',
        resolve: { page: pageLayout('rewards/store-credit/credit-liability') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/store-credit/feature-credit-liability'
            )
          ).CreditLiabilityPage,
      },
      {
        path: 'merge-balances',
        title: 'Merge balances',
        resolve: { page: pageLayout('rewards/store-credit/merge-balances') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/store-credit/feature-merge-balances'
            )
          ).MergeBalancesPage,
      },
    ],
  },
];
