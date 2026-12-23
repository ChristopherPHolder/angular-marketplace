import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Lower unit prices for larger quantities.
 * Only for people with `contract-pricing.tiers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/tiers'),
      permissionGuard('contract-pricing.tiers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Volume tiers',
        resolve: { page: pageLayout('contract-pricing/tiers/volume-tiers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/tiers/feature-volume-tiers'
            )
          ).VolumeTiersPage,
      },
      {
        path: 'tier-table/:id',
        title: 'Tier table',
        resolve: { page: pageLayout('contract-pricing/tiers/tier-table') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/tiers/feature-tier-table'
            )
          ).TierTablePage,
      },
      {
        path: 'define-volume-tiers',
        title: 'Define volume tiers',
        resolve: {
          page: pageLayout('contract-pricing/tiers/define-volume-tiers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/tiers/feature-define-volume-tiers'
            )
          ).DefineVolumeTiersPage,
      },
      {
        path: 'tier-uptake',
        title: 'Tier uptake',
        resolve: { page: pageLayout('contract-pricing/tiers/tier-uptake') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/tiers/feature-tier-uptake'
            )
          ).TierUptakePage,
      },
      {
        path: 'simulate-a-tier-change',
        title: 'Simulate a tier change',
        resolve: {
          page: pageLayout('contract-pricing/tiers/simulate-a-tier-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/tiers/feature-simulate-a-tier-change'
            )
          ).SimulateATierChangePage,
      },
    ],
  },
];
