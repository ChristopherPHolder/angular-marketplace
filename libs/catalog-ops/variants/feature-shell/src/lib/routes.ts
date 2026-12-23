import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Sizes and colours of one product.
 * Only for people with `catalog-ops.variants.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/variants'),
      permissionGuard('catalog-ops.variants.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Variant families',
        resolve: { page: pageLayout('catalog-ops/variants/variant-families') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/variants/feature-variant-families'
            )
          ).VariantFamiliesPage,
      },
      {
        path: 'variant-family/:id',
        title: 'Variant family',
        resolve: { page: pageLayout('catalog-ops/variants/variant-family') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/variants/feature-variant-family'
            )
          ).VariantFamilyPage,
      },
      {
        path: 'group-variants',
        title: 'Group variants',
        resolve: { page: pageLayout('catalog-ops/variants/group-variants') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/variants/feature-group-variants'
            )
          ).GroupVariantsPage,
      },
      {
        path: 'family-completeness',
        title: 'Family completeness',
        resolve: {
          page: pageLayout('catalog-ops/variants/family-completeness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/variants/feature-family-completeness'
            )
          ).FamilyCompletenessPage,
      },
      {
        path: 'split-a-family',
        title: 'Split a family',
        resolve: { page: pageLayout('catalog-ops/variants/split-a-family') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/variants/feature-split-a-family'
            )
          ).SplitAFamilyPage,
      },
    ],
  },
];
