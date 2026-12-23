import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Fees we give up to win sellers.
 * Only for people with `commissions.incentive-offers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/incentive-offers'),
      permissionGuard('commissions.incentive-offers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Fee waivers',
        resolve: {
          page: pageLayout('commissions/incentive-offers/fee-waivers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/incentive-offers/feature-fee-waivers'
            )
          ).FeeWaiversPage,
      },
      {
        path: 'fee-waiver/:id',
        title: 'Fee waiver',
        resolve: {
          page: pageLayout('commissions/incentive-offers/fee-waiver'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/incentive-offers/feature-fee-waiver'
            )
          ).FeeWaiverPage,
      },
      {
        path: 'grant-a-fee-waiver',
        title: 'Grant a fee waiver',
        resolve: {
          page: pageLayout('commissions/incentive-offers/grant-a-fee-waiver'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/incentive-offers/feature-grant-a-fee-waiver'
            )
          ).GrantAFeeWaiverPage,
      },
      {
        path: 'waiver-cost',
        title: 'Waiver cost',
        resolve: {
          page: pageLayout('commissions/incentive-offers/waiver-cost'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/incentive-offers/feature-waiver-cost'
            )
          ).WaiverCostPage,
      },
      {
        path: 'target-new-sellers',
        title: 'Target new sellers',
        resolve: {
          page: pageLayout('commissions/incentive-offers/target-new-sellers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/incentive-offers/feature-target-new-sellers'
            )
          ).TargetNewSellersPage,
      },
    ],
  },
];
