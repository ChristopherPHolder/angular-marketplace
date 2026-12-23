import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * A corner of the market that belongs to one brand.
 * Only for people with `merchandising.brand-stores.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/brand-stores'),
      permissionGuard('merchandising.brand-stores.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Brand stores',
        resolve: {
          page: pageLayout('merchandising/brand-stores/brand-stores'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/brand-stores/feature-brand-stores'
            )
          ).BrandStoresPage,
      },
      {
        path: 'brand-store/:id',
        title: 'Brand store',
        resolve: { page: pageLayout('merchandising/brand-stores/brand-store') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/brand-stores/feature-brand-store'
            )
          ).BrandStorePage,
      },
      {
        path: 'open-a-brand-store',
        title: 'Open a brand store',
        resolve: {
          page: pageLayout('merchandising/brand-stores/open-a-brand-store'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/brand-stores/feature-open-a-brand-store'
            )
          ).OpenABrandStorePage,
      },
      {
        path: 'brand-traffic',
        title: 'Brand traffic',
        resolve: {
          page: pageLayout('merchandising/brand-stores/brand-traffic'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/brand-stores/feature-brand-traffic'
            )
          ).BrandTrafficPage,
      },
      {
        path: 'arrange-brand-modules',
        title: 'Arrange brand modules',
        resolve: {
          page: pageLayout('merchandising/brand-stores/arrange-brand-modules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/brand-stores/feature-arrange-brand-modules'
            )
          ).ArrangeBrandModulesPage,
      },
    ],
  },
];
