import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Taking used goods back and selling them again.
 * Only for people with `sustainability.circular.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/circular'),
      permissionGuard('sustainability.circular.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Trade-in offers',
        resolve: {
          page: pageLayout('sustainability/circular/trade-in-offers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/circular/feature-trade-in-offers'
            )
          ).TradeInOffersPage,
      },
      {
        path: 'trade-in-offer/:id',
        title: 'Trade-in offer',
        resolve: { page: pageLayout('sustainability/circular/trade-in-offer') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/circular/feature-trade-in-offer'
            )
          ).TradeInOfferPage,
      },
      {
        path: 'make-a-trade-in-offer',
        title: 'Make a trade-in offer',
        resolve: {
          page: pageLayout('sustainability/circular/make-a-trade-in-offer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/circular/feature-make-a-trade-in-offer'
            )
          ).MakeATradeInOfferPage,
      },
      {
        path: 'circular-revenue',
        title: 'Circular revenue',
        resolve: {
          page: pageLayout('sustainability/circular/circular-revenue'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/circular/feature-circular-revenue'
            )
          ).CircularRevenuePage,
      },
      {
        path: 'accept-a-traded-item',
        title: 'Accept a traded item',
        resolve: {
          page: pageLayout('sustainability/circular/accept-a-traded-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/circular/feature-accept-a-traded-item'
            )
          ).AcceptATradedItemPage,
      },
    ],
  },
];
