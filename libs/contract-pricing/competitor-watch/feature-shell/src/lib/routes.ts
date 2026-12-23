import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What others charge for similar things.
 * Only for people with `contract-pricing.competitor-watch.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/competitor-watch'),
      permissionGuard('contract-pricing.competitor-watch.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tracked competitor prices',
        resolve: {
          page: pageLayout(
            'contract-pricing/competitor-watch/tracked-competitor-prices',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/competitor-watch/feature-tracked-competitor-prices'
            )
          ).TrackedCompetitorPricesPage,
      },
      {
        path: 'competitor-offer/:id',
        title: 'Competitor offer',
        resolve: {
          page: pageLayout(
            'contract-pricing/competitor-watch/competitor-offer',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/competitor-watch/feature-competitor-offer'
            )
          ).CompetitorOfferPage,
      },
      {
        path: 'track-a-competitor-price',
        title: 'Track a competitor price',
        resolve: {
          page: pageLayout(
            'contract-pricing/competitor-watch/track-a-competitor-price',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/competitor-watch/feature-track-a-competitor-price'
            )
          ).TrackACompetitorPricePage,
      },
      {
        path: 'price-position',
        title: 'Price position',
        resolve: {
          page: pageLayout('contract-pricing/competitor-watch/price-position'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/competitor-watch/feature-price-position'
            )
          ).PricePositionPage,
      },
      {
        path: 'set-a-matching-rule',
        title: 'Set a matching rule',
        resolve: {
          page: pageLayout(
            'contract-pricing/competitor-watch/set-a-matching-rule',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/competitor-watch/feature-set-a-matching-rule'
            )
          ).SetAMatchingRulePage,
      },
    ],
  },
];
