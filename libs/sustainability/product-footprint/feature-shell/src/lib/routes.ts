import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What each product costs the climate.
 * Only for people with `sustainability.product-footprint.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/product-footprint'),
      permissionGuard('sustainability.product-footprint.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product footprints',
        resolve: {
          page: pageLayout(
            'sustainability/product-footprint/product-footprints',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/product-footprint/feature-product-footprints'
            )
          ).ProductFootprintsPage,
      },
      {
        path: 'product-footprint/:id',
        title: 'Product footprint',
        resolve: {
          page: pageLayout(
            'sustainability/product-footprint/product-footprint',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/product-footprint/feature-product-footprint'
            )
          ).ProductFootprintPage,
      },
      {
        path: 'declare-a-footprint',
        title: 'Declare a footprint',
        resolve: {
          page: pageLayout(
            'sustainability/product-footprint/declare-a-footprint',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/product-footprint/feature-declare-a-footprint'
            )
          ).DeclareAFootprintPage,
      },
      {
        path: 'footprint-coverage',
        title: 'Footprint coverage',
        resolve: {
          page: pageLayout(
            'sustainability/product-footprint/footprint-coverage',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/product-footprint/feature-footprint-coverage'
            )
          ).FootprintCoveragePage,
      },
      {
        path: 'compare-materials',
        title: 'Compare materials',
        resolve: {
          page: pageLayout(
            'sustainability/product-footprint/compare-materials',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/product-footprint/feature-compare-materials'
            )
          ).CompareMaterialsPage,
      },
    ],
  },
];
