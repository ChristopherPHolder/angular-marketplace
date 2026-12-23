import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The things a rule is allowed to know about.
 * Only for people with `rules-engine.fact-models.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/fact-models'),
      permissionGuard('rules-engine.fact-models.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Fact types',
        resolve: { page: pageLayout('rules-engine/fact-models/fact-types') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fact-models/feature-fact-types'
            )
          ).FactTypesPage,
      },
      {
        path: 'fact-type/:id',
        title: 'Fact type',
        resolve: { page: pageLayout('rules-engine/fact-models/fact-type') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fact-models/feature-fact-type'
            )
          ).FactTypePage,
      },
      {
        path: 'define-a-fact-type',
        title: 'Define a fact type',
        resolve: {
          page: pageLayout('rules-engine/fact-models/define-a-fact-type'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fact-models/feature-define-a-fact-type'
            )
          ).DefineAFactTypePage,
      },
      {
        path: 'fact-usage',
        title: 'Fact usage',
        resolve: { page: pageLayout('rules-engine/fact-models/fact-usage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fact-models/feature-fact-usage'
            )
          ).FactUsagePage,
      },
      {
        path: 'import-fact-samples',
        title: 'Import fact samples',
        resolve: {
          page: pageLayout('rules-engine/fact-models/import-fact-samples'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/fact-models/feature-import-fact-samples'
            )
          ).ImportFactSamplesPage,
      },
    ],
  },
];
