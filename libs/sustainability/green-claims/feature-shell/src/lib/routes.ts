import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Saying only what we can prove.
 * Only for people with `sustainability.green-claims.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/green-claims'),
      permissionGuard('sustainability.green-claims.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Environmental claims',
        resolve: {
          page: pageLayout('sustainability/green-claims/environmental-claims'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/green-claims/feature-environmental-claims'
            )
          ).EnvironmentalClaimsPage,
      },
      {
        path: 'environmental-claim/:id',
        title: 'Environmental claim',
        resolve: {
          page: pageLayout('sustainability/green-claims/environmental-claim'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/green-claims/feature-environmental-claim'
            )
          ).EnvironmentalClaimPage,
      },
      {
        path: 'substantiate-a-claim',
        title: 'Substantiate a claim',
        resolve: {
          page: pageLayout('sustainability/green-claims/substantiate-a-claim'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/green-claims/feature-substantiate-a-claim'
            )
          ).SubstantiateAClaimPage,
      },
      {
        path: 'claim-compliance',
        title: 'Claim compliance',
        resolve: {
          page: pageLayout('sustainability/green-claims/claim-compliance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/green-claims/feature-claim-compliance'
            )
          ).ClaimCompliancePage,
      },
      {
        path: 'withdraw-a-claim',
        title: 'Withdraw a claim',
        resolve: {
          page: pageLayout('sustainability/green-claims/withdraw-a-claim'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/green-claims/feature-withdraw-a-claim'
            )
          ).WithdrawAClaimPage,
      },
    ],
  },
];
