import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How suggestions are chosen.
 * Only for people with `personalization.recommendation-models.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/recommendation-models'),
      permissionGuard('personalization.recommendation-models.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Recommendation strategies',
        resolve: {
          page: pageLayout(
            'personalization/recommendation-models/recommendation-strategies',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/recommendation-models/feature-recommendation-strategies'
            )
          ).RecommendationStrategiesPage,
      },
      {
        path: 'recommendation-strategy/:id',
        title: 'Recommendation strategy',
        resolve: {
          page: pageLayout(
            'personalization/recommendation-models/recommendation-strategy',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/recommendation-models/feature-recommendation-strategy'
            )
          ).RecommendationStrategyPage,
      },
      {
        path: 'configure-a-strategy',
        title: 'Configure a strategy',
        resolve: {
          page: pageLayout(
            'personalization/recommendation-models/configure-a-strategy',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/recommendation-models/feature-configure-a-strategy'
            )
          ).ConfigureAStrategyPage,
      },
      {
        path: 'recommendation-revenue',
        title: 'Recommendation revenue',
        resolve: {
          page: pageLayout(
            'personalization/recommendation-models/recommendation-revenue',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/recommendation-models/feature-recommendation-revenue'
            )
          ).RecommendationRevenuePage,
      },
      {
        path: 'exclude-items',
        title: 'Exclude items',
        resolve: {
          page: pageLayout(
            'personalization/recommendation-models/exclude-items',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/recommendation-models/feature-exclude-items'
            )
          ).ExcludeItemsPage,
      },
    ],
  },
];
