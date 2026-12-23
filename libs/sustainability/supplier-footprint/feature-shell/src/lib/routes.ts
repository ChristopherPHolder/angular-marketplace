import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Asking suppliers for their figures.
 * Only for people with `sustainability.supplier-footprint.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/supplier-footprint'),
      permissionGuard('sustainability.supplier-footprint.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supplier disclosures',
        resolve: {
          page: pageLayout(
            'sustainability/supplier-footprint/supplier-disclosures',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/supplier-footprint/feature-supplier-disclosures'
            )
          ).SupplierDisclosuresPage,
      },
      {
        path: 'supplier-disclosure/:id',
        title: 'Supplier disclosure',
        resolve: {
          page: pageLayout(
            'sustainability/supplier-footprint/supplier-disclosure',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/supplier-footprint/feature-supplier-disclosure'
            )
          ).SupplierDisclosurePage,
      },
      {
        path: 'request-a-disclosure',
        title: 'Request a disclosure',
        resolve: {
          page: pageLayout(
            'sustainability/supplier-footprint/request-a-disclosure',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/supplier-footprint/feature-request-a-disclosure'
            )
          ).RequestADisclosurePage,
      },
      {
        path: 'disclosure-rate',
        title: 'Disclosure rate',
        resolve: {
          page: pageLayout('sustainability/supplier-footprint/disclosure-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/supplier-footprint/feature-disclosure-rate'
            )
          ).DisclosureRatePage,
      },
      {
        path: 'score-a-disclosure',
        title: 'Score a disclosure',
        resolve: {
          page: pageLayout(
            'sustainability/supplier-footprint/score-a-disclosure',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/supplier-footprint/feature-score-a-disclosure'
            )
          ).ScoreADisclosurePage,
      },
    ],
  },
];
