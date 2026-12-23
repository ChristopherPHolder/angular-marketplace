import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Which listings are suggested to whom.
 * Only for people with `marketing.recommendations.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/recommendations'),
      permissionGuard('marketing.recommendations.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Recommendation rules',
        resolve: {
          page: pageLayout('marketing/recommendations/recommendation-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/recommendations/feature-recommendation-rules'
            )
          ).RecommendationRulesPage,
      },
      {
        path: 'recommendation-editor',
        title: 'Recommendation editor',
        resolve: {
          page: pageLayout('marketing/recommendations/recommendation-editor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/recommendations/feature-recommendation-editor'
            )
          ).RecommendationEditorPage,
      },
    ],
  },
];
