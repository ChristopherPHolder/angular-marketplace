import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Money held until the asset is back and well.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/deposits'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Deposits held',
        resolve: { page: pageLayout('rentals/deposits/deposits-held') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/deposits/feature-deposits-held'))
            .DepositsHeldPage,
      },
      {
        path: 'deposit/:id',
        title: 'Deposit',
        resolve: { page: pageLayout('rentals/deposits/deposit') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/deposits/feature-deposit'))
            .DepositPage,
      },
      {
        path: 'take-a-deposit',
        title: 'Take a deposit',
        resolve: { page: pageLayout('rentals/deposits/take-a-deposit') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/deposits/feature-take-a-deposit'))
            .TakeADepositPage,
      },
      {
        path: 'deposit-overview',
        title: 'Deposit overview',
        resolve: { page: pageLayout('rentals/deposits/deposit-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/deposits/feature-deposit-overview'
            )
          ).DepositOverviewPage,
      },
      {
        path: 'release-a-deposit',
        title: 'Release a deposit',
        resolve: { page: pageLayout('rentals/deposits/release-a-deposit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/deposits/feature-release-a-deposit'
            )
          ).ReleaseADepositPage,
      },
    ],
  },
];
