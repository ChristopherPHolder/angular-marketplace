import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Turning suppliers' words into ours.
 * Only for people with `catalog-ops.attribute-mapping.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/attribute-mapping'),
      permissionGuard('catalog-ops.attribute-mapping.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Attribute maps',
        resolve: {
          page: pageLayout('catalog-ops/attribute-mapping/attribute-maps'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/attribute-mapping/feature-attribute-maps'
            )
          ).AttributeMapsPage,
      },
      {
        path: 'attribute-map/:id',
        title: 'Attribute map',
        resolve: {
          page: pageLayout('catalog-ops/attribute-mapping/attribute-map'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/attribute-mapping/feature-attribute-map'
            )
          ).AttributeMapPage,
      },
      {
        path: 'map-an-attribute',
        title: 'Map an attribute',
        resolve: {
          page: pageLayout('catalog-ops/attribute-mapping/map-an-attribute'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/attribute-mapping/feature-map-an-attribute'
            )
          ).MapAnAttributePage,
      },
      {
        path: 'mapping-coverage',
        title: 'Mapping coverage',
        resolve: {
          page: pageLayout('catalog-ops/attribute-mapping/mapping-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/attribute-mapping/feature-mapping-coverage'
            )
          ).MappingCoveragePage,
      },
      {
        path: 'test-a-mapping',
        title: 'Test a mapping',
        resolve: {
          page: pageLayout('catalog-ops/attribute-mapping/test-a-mapping'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/attribute-mapping/feature-test-a-mapping'
            )
          ).TestAMappingPage,
      },
    ],
  },
];
