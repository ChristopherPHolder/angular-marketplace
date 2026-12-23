import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Deciding whether two offers are the same product.
 * Only for people with `catalog-ops.matching.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/matching'),
      permissionGuard('catalog-ops.matching.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Match candidates',
        resolve: { page: pageLayout('catalog-ops/matching/match-candidates') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/matching/feature-match-candidates'
            )
          ).MatchCandidatesPage,
      },
      {
        path: 'match-candidate/:id',
        title: 'Match candidate',
        resolve: { page: pageLayout('catalog-ops/matching/match-candidate') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/matching/feature-match-candidate'
            )
          ).MatchCandidatePage,
      },
      {
        path: 'confirm-a-match',
        title: 'Confirm a match',
        resolve: { page: pageLayout('catalog-ops/matching/confirm-a-match') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/matching/feature-confirm-a-match'
            )
          ).ConfirmAMatchPage,
      },
      {
        path: 'match-rate',
        title: 'Match rate',
        resolve: { page: pageLayout('catalog-ops/matching/match-rate') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/matching/feature-match-rate'))
            .MatchRatePage,
      },
      {
        path: 'propose-a-new-product',
        title: 'Propose a new product',
        resolve: {
          page: pageLayout('catalog-ops/matching/propose-a-new-product'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/matching/feature-propose-a-new-product'
            )
          ).ProposeANewProductPage,
      },
    ],
  },
];
