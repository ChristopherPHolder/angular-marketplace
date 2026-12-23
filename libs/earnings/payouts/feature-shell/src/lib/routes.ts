import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money on its way to the bank.
 * Only for people with `earnings.payouts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('earnings/payouts'),
      permissionGuard('earnings.payouts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payouts',
        resolve: { page: pageLayout('earnings/payouts/payouts') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/payouts/feature-payouts'))
            .PayoutsPage,
      },
      {
        path: 'payout/:id',
        title: 'Payout',
        resolve: { page: pageLayout('earnings/payouts/payout') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/payouts/feature-payout'))
            .PayoutPage,
      },
      {
        path: 'payout-account',
        title: 'Payout account',
        resolve: { page: pageLayout('earnings/payouts/payout-account') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/payouts/feature-payout-account'))
            .PayoutAccountPage,
      },
    ],
  },
];
