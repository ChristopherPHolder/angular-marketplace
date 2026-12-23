import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The lowest prices anyone may quote.
 * Only for people with `contract-pricing.price-floors.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/price-floors'),
      permissionGuard('contract-pricing.price-floors.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Price floors',
        resolve: {
          page: pageLayout('contract-pricing/price-floors/price-floors'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-floors/feature-price-floors'
            )
          ).PriceFloorsPage,
      },
      {
        path: 'price-floor/:id',
        title: 'Price floor',
        resolve: {
          page: pageLayout('contract-pricing/price-floors/price-floor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-floors/feature-price-floor'
            )
          ).PriceFloorPage,
      },
      {
        path: 'set-a-price-floor',
        title: 'Set a price floor',
        resolve: {
          page: pageLayout('contract-pricing/price-floors/set-a-price-floor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-floors/feature-set-a-price-floor'
            )
          ).SetAPriceFloorPage,
      },
      {
        path: 'floor-breaches',
        title: 'Floor breaches',
        resolve: {
          page: pageLayout('contract-pricing/price-floors/floor-breaches'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-floors/feature-floor-breaches'
            )
          ).FloorBreachesPage,
      },
      {
        path: 'request-a-floor-exception',
        title: 'Request a floor exception',
        resolve: {
          page: pageLayout(
            'contract-pricing/price-floors/request-a-floor-exception',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-floors/feature-request-a-floor-exception'
            )
          ).RequestAFloorExceptionPage,
      },
    ],
  },
];
