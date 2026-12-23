import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Protecting brands from misuse.
 * Only for people with `catalog-ops.brand-registry.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/brand-registry'),
      permissionGuard('catalog-ops.brand-registry.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Registered brands',
        resolve: {
          page: pageLayout('catalog-ops/brand-registry/registered-brands'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/brand-registry/feature-registered-brands'
            )
          ).RegisteredBrandsPage,
      },
      {
        path: 'registered-brand/:id',
        title: 'Registered brand',
        resolve: {
          page: pageLayout('catalog-ops/brand-registry/registered-brand'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/brand-registry/feature-registered-brand'
            )
          ).RegisteredBrandPage,
      },
      {
        path: 'register-a-brand',
        title: 'Register a brand',
        resolve: {
          page: pageLayout('catalog-ops/brand-registry/register-a-brand'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/brand-registry/feature-register-a-brand'
            )
          ).RegisterABrandPage,
      },
      {
        path: 'brand-usage',
        title: 'Brand usage',
        resolve: { page: pageLayout('catalog-ops/brand-registry/brand-usage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/brand-registry/feature-brand-usage'
            )
          ).BrandUsagePage,
      },
      {
        path: 'report-a-brand-misuse',
        title: 'Report a brand misuse',
        resolve: {
          page: pageLayout('catalog-ops/brand-registry/report-a-brand-misuse'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/brand-registry/feature-report-a-brand-misuse'
            )
          ).ReportABrandMisusePage,
      },
    ],
  },
];
