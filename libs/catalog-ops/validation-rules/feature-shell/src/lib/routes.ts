import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Checks that stop bad product data.
 * Only for people with `catalog-ops.validation-rules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/validation-rules'),
      permissionGuard('catalog-ops.validation-rules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Validation rules',
        resolve: {
          page: pageLayout('catalog-ops/validation-rules/validation-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/validation-rules/feature-validation-rules'
            )
          ).ValidationRulesPage,
      },
      {
        path: 'validation-rule/:id',
        title: 'Validation rule',
        resolve: {
          page: pageLayout('catalog-ops/validation-rules/validation-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/validation-rules/feature-validation-rule'
            )
          ).ValidationRulePage,
      },
      {
        path: 'write-a-validation-rule',
        title: 'Write a validation rule',
        resolve: {
          page: pageLayout(
            'catalog-ops/validation-rules/write-a-validation-rule',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/validation-rules/feature-write-a-validation-rule'
            )
          ).WriteAValidationRulePage,
      },
      {
        path: 'rule-hit-rate',
        title: 'Rule hit rate',
        resolve: {
          page: pageLayout('catalog-ops/validation-rules/rule-hit-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/validation-rules/feature-rule-hit-rate'
            )
          ).RuleHitRatePage,
      },
      {
        path: 'try-a-rule-on-samples',
        title: 'Try a rule on samples',
        resolve: {
          page: pageLayout(
            'catalog-ops/validation-rules/try-a-rule-on-samples',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/validation-rules/feature-try-a-rule-on-samples'
            )
          ).TryARuleOnSamplesPage,
      },
    ],
  },
];
