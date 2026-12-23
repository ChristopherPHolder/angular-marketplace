import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What moves up or down in search and category lists.
 * Only for people with `merchandising.ranking-rules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/ranking-rules'),
      permissionGuard('merchandising.ranking-rules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Ranking rules',
        resolve: {
          page: pageLayout('merchandising/ranking-rules/ranking-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/ranking-rules/feature-ranking-rules'
            )
          ).RankingRulesPage,
      },
      {
        path: 'ranking-rule/:id',
        title: 'Ranking rule',
        resolve: {
          page: pageLayout('merchandising/ranking-rules/ranking-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/ranking-rules/feature-ranking-rule'
            )
          ).RankingRulePage,
      },
      {
        path: 'write-a-boost-rule',
        title: 'Write a boost rule',
        resolve: {
          page: pageLayout('merchandising/ranking-rules/write-a-boost-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/ranking-rules/feature-write-a-boost-rule'
            )
          ).WriteABoostRulePage,
      },
      {
        path: 'ranking-effect',
        title: 'Ranking effect',
        resolve: {
          page: pageLayout('merchandising/ranking-rules/ranking-effect'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/ranking-rules/feature-ranking-effect'
            )
          ).RankingEffectPage,
      },
      {
        path: 'preview-a-ranking',
        title: 'Preview a ranking',
        resolve: {
          page: pageLayout('merchandising/ranking-rules/preview-a-ranking'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/ranking-rules/feature-preview-a-ranking'
            )
          ).PreviewARankingPage,
      },
    ],
  },
];
