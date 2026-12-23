import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Levels that reward good selling.
 * Only for people with `seller-relations.seller-tiers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/seller-tiers'),
      permissionGuard('seller-relations.seller-tiers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller levels',
        resolve: {
          page: pageLayout('seller-relations/seller-tiers/seller-levels'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-tiers/feature-seller-levels'
            )
          ).SellerLevelsPage,
      },
      {
        path: 'seller-level/:id',
        title: 'Seller level',
        resolve: {
          page: pageLayout('seller-relations/seller-tiers/seller-level'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-tiers/feature-seller-level'
            )
          ).SellerLevelPage,
      },
      {
        path: 'define-a-seller-level',
        title: 'Define a seller level',
        resolve: {
          page: pageLayout(
            'seller-relations/seller-tiers/define-a-seller-level',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-tiers/feature-define-a-seller-level'
            )
          ).DefineASellerLevelPage,
      },
      {
        path: 'level-distribution',
        title: 'Level distribution',
        resolve: {
          page: pageLayout('seller-relations/seller-tiers/level-distribution'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-tiers/feature-level-distribution'
            )
          ).LevelDistributionPage,
      },
      {
        path: 'grant-a-level-exception',
        title: 'Grant a level exception',
        resolve: {
          page: pageLayout(
            'seller-relations/seller-tiers/grant-a-level-exception',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-tiers/feature-grant-a-level-exception'
            )
          ).GrantALevelExceptionPage,
      },
    ],
  },
];
