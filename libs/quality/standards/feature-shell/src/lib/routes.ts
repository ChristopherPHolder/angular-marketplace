import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The rules products must meet.
 * Only for people with `quality.standards.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/standards'),
      permissionGuard('quality.standards.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product standards',
        resolve: { page: pageLayout('quality/standards/product-standards') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/standards/feature-product-standards'
            )
          ).ProductStandardsPage,
      },
      {
        path: 'product-standard/:id',
        title: 'Product standard',
        resolve: { page: pageLayout('quality/standards/product-standard') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/standards/feature-product-standard'
            )
          ).ProductStandardPage,
      },
      {
        path: 'adopt-a-standard',
        title: 'Adopt a standard',
        resolve: { page: pageLayout('quality/standards/adopt-a-standard') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/standards/feature-adopt-a-standard'
            )
          ).AdoptAStandardPage,
      },
      {
        path: 'standard-coverage',
        title: 'Standard coverage',
        resolve: { page: pageLayout('quality/standards/standard-coverage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/standards/feature-standard-coverage'
            )
          ).StandardCoveragePage,
      },
      {
        path: 'assess-a-gap',
        title: 'Assess a gap',
        resolve: { page: pageLayout('quality/standards/assess-a-gap') },
        loadComponent: async () =>
          (await import('@marketplace/quality/standards/feature-assess-a-gap'))
            .AssessAGapPage,
      },
    ],
  },
];
