import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Which of their fields is which of ours.
 * Only for people with `integrations.field-mappings.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/field-mappings'),
      permissionGuard('integrations.field-mappings.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Field mappings',
        resolve: {
          page: pageLayout('integrations/field-mappings/field-mappings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/field-mappings/feature-field-mappings'
            )
          ).FieldMappingsPage,
      },
      {
        path: 'field-mapping/:id',
        title: 'Field mapping',
        resolve: {
          page: pageLayout('integrations/field-mappings/field-mapping'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/field-mappings/feature-field-mapping'
            )
          ).FieldMappingPage,
      },
      {
        path: 'map-two-systems',
        title: 'Map two systems',
        resolve: {
          page: pageLayout('integrations/field-mappings/map-two-systems'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/field-mappings/feature-map-two-systems'
            )
          ).MapTwoSystemsPage,
      },
      {
        path: 'mapping-coverage',
        title: 'Mapping coverage',
        resolve: {
          page: pageLayout('integrations/field-mappings/mapping-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/field-mappings/feature-mapping-coverage'
            )
          ).MappingCoveragePage,
      },
      {
        path: 'add-a-value-translation',
        title: 'Add a value translation',
        resolve: {
          page: pageLayout(
            'integrations/field-mappings/add-a-value-translation',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/field-mappings/feature-add-a-value-translation'
            )
          ).AddAValueTranslationPage,
      },
    ],
  },
];
