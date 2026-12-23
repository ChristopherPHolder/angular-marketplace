import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Places where content differs by visitor.
 * Only for people with `personalization.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/home'),
      permissionGuard('personalization.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Personalized placements',
        resolve: {
          page: pageLayout('personalization/home/personalized-placements'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/home/feature-personalized-placements'
            )
          ).PersonalizedPlacementsPage,
      },
      {
        path: 'placement/:id',
        title: 'Placement',
        resolve: { page: pageLayout('personalization/home/placement') },
        loadComponent: async () =>
          (await import('@marketplace/personalization/home/feature-placement'))
            .PlacementPage,
      },
      {
        path: 'create-a-placement',
        title: 'Create a placement',
        resolve: {
          page: pageLayout('personalization/home/create-a-placement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/home/feature-create-a-placement'
            )
          ).CreateAPlacementPage,
      },
      {
        path: 'personalization-lift',
        title: 'Personalization lift',
        resolve: {
          page: pageLayout('personalization/home/personalization-lift'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/home/feature-personalization-lift'
            )
          ).PersonalizationLiftPage,
      },
      {
        path: 'pause-placements',
        title: 'Pause placements',
        resolve: { page: pageLayout('personalization/home/pause-placements') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/home/feature-pause-placements'
            )
          ).PausePlacementsPage,
      },
    ],
  },
];
