import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Barcodes and numbers that name products.
 * Only for people with `catalog-ops.identifiers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/identifiers'),
      permissionGuard('catalog-ops.identifiers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product identifiers',
        resolve: {
          page: pageLayout('catalog-ops/identifiers/product-identifiers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/identifiers/feature-product-identifiers'
            )
          ).ProductIdentifiersPage,
      },
      {
        path: 'identifier-record/:id',
        title: 'Identifier record',
        resolve: {
          page: pageLayout('catalog-ops/identifiers/identifier-record'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/identifiers/feature-identifier-record'
            )
          ).IdentifierRecordPage,
      },
      {
        path: 'claim-an-identifier-range',
        title: 'Claim an identifier range',
        resolve: {
          page: pageLayout('catalog-ops/identifiers/claim-an-identifier-range'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/identifiers/feature-claim-an-identifier-range'
            )
          ).ClaimAnIdentifierRangePage,
      },
      {
        path: 'identifier-conflicts',
        title: 'Identifier conflicts',
        resolve: {
          page: pageLayout('catalog-ops/identifiers/identifier-conflicts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/identifiers/feature-identifier-conflicts'
            )
          ).IdentifierConflictsPage,
      },
      {
        path: 'request-an-exemption',
        title: 'Request an exemption',
        resolve: {
          page: pageLayout('catalog-ops/identifiers/request-an-exemption'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/identifiers/feature-request-an-exemption'
            )
          ).RequestAnExemptionPage,
      },
    ],
  },
];
