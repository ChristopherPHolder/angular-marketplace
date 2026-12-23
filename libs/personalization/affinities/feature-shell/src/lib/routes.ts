import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What people like, by category.
 * Only for people with `personalization.affinities.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/affinities'),
      permissionGuard('personalization.affinities.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Affinity profiles',
        resolve: {
          page: pageLayout('personalization/affinities/affinity-profiles'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/affinities/feature-affinity-profiles'
            )
          ).AffinityProfilesPage,
      },
      {
        path: 'affinity-profile/:id',
        title: 'Affinity profile',
        resolve: {
          page: pageLayout('personalization/affinities/affinity-profile'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/affinities/feature-affinity-profile'
            )
          ).AffinityProfilePage,
      },
      {
        path: 'tune-an-affinity',
        title: 'Tune an affinity',
        resolve: {
          page: pageLayout('personalization/affinities/tune-an-affinity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/affinities/feature-tune-an-affinity'
            )
          ).TuneAnAffinityPage,
      },
      {
        path: 'affinity-map',
        title: 'Affinity map',
        resolve: {
          page: pageLayout('personalization/affinities/affinity-map'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/affinities/feature-affinity-map'
            )
          ).AffinityMapPage,
      },
      {
        path: 'merge-affinities',
        title: 'Merge affinities',
        resolve: {
          page: pageLayout('personalization/affinities/merge-affinities'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/affinities/feature-merge-affinities'
            )
          ).MergeAffinitiesPage,
      },
    ],
  },
];
