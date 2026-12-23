import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the collections planning of a page show.
 * Only for people with `merchandising.collections-planning.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/collections-planning'),
      permissionGuard('merchandising.collections-planning.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Planned collections',
        resolve: {
          page: pageLayout(
            'merchandising/collections-planning/planned-collections',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/collections-planning/feature-planned-collections'
            )
          ).PlannedCollectionsPage,
      },
      {
        path: 'planned-collection/:id',
        title: 'Planned collection',
        resolve: {
          page: pageLayout(
            'merchandising/collections-planning/planned-collection',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/collections-planning/feature-planned-collection'
            )
          ).PlannedCollectionPage,
      },
      {
        path: 'plan-a-collection',
        title: 'Plan a collection',
        resolve: {
          page: pageLayout(
            'merchandising/collections-planning/plan-a-collection',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/collections-planning/feature-plan-a-collection'
            )
          ).PlanACollectionPage,
      },
      {
        path: 'seasonal-calendar',
        title: 'Seasonal calendar',
        resolve: {
          page: pageLayout(
            'merchandising/collections-planning/seasonal-calendar',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/collections-planning/feature-seasonal-calendar'
            )
          ).SeasonalCalendarPage,
      },
      {
        path: 'fill-a-collection-by-rules',
        title: 'Fill a collection by rules',
        resolve: {
          page: pageLayout(
            'merchandising/collections-planning/fill-a-collection-by-rules',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/collections-planning/feature-fill-a-collection-by-rules'
            )
          ).FillACollectionByRulesPage,
      },
    ],
  },
];
