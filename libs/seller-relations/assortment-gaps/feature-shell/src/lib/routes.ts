import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What buyers want and nobody offers.
 * Only for people with `seller-relations.assortment-gaps.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/assortment-gaps'),
      permissionGuard('seller-relations.assortment-gaps.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Assortment gaps',
        resolve: {
          page: pageLayout('seller-relations/assortment-gaps/assortment-gaps'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/assortment-gaps/feature-assortment-gaps'
            )
          ).AssortmentGapsPage,
      },
      {
        path: 'assortment-gap/:id',
        title: 'Assortment gap',
        resolve: {
          page: pageLayout('seller-relations/assortment-gaps/assortment-gap'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/assortment-gaps/feature-assortment-gap'
            )
          ).AssortmentGapPage,
      },
      {
        path: 'request-sellers-for-a-gap',
        title: 'Request sellers for a gap',
        resolve: {
          page: pageLayout(
            'seller-relations/assortment-gaps/request-sellers-for-a-gap',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/assortment-gaps/feature-request-sellers-for-a-gap'
            )
          ).RequestSellersForAGapPage,
      },
      {
        path: 'demand-without-supply',
        title: 'Demand without supply',
        resolve: {
          page: pageLayout(
            'seller-relations/assortment-gaps/demand-without-supply',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/assortment-gaps/feature-demand-without-supply'
            )
          ).DemandWithoutSupplyPage,
      },
      {
        path: 'assign-a-gap',
        title: 'Assign a gap',
        resolve: {
          page: pageLayout('seller-relations/assortment-gaps/assign-a-gap'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/assortment-gaps/feature-assign-a-gap'
            )
          ).AssignAGapPage,
      },
    ],
  },
];
