import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Groups of visitors with something in common.
 * Only for people with `personalization.audiences.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/audiences'),
      permissionGuard('personalization.audiences.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Audiences',
        resolve: { page: pageLayout('personalization/audiences/audiences') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/audiences/feature-audiences'
            )
          ).AudiencesPage,
      },
      {
        path: 'audience/:id',
        title: 'Audience',
        resolve: { page: pageLayout('personalization/audiences/audience') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/audiences/feature-audience'
            )
          ).AudiencePage,
      },
      {
        path: 'define-an-audience',
        title: 'Define an audience',
        resolve: {
          page: pageLayout('personalization/audiences/define-an-audience'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/audiences/feature-define-an-audience'
            )
          ).DefineAnAudiencePage,
      },
      {
        path: 'audience-sizes',
        title: 'Audience sizes',
        resolve: {
          page: pageLayout('personalization/audiences/audience-sizes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/audiences/feature-audience-sizes'
            )
          ).AudienceSizesPage,
      },
      {
        path: 'combine-audiences',
        title: 'Combine audiences',
        resolve: {
          page: pageLayout('personalization/audiences/combine-audiences'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/audiences/feature-combine-audiences'
            )
          ).CombineAudiencesPage,
      },
    ],
  },
];
