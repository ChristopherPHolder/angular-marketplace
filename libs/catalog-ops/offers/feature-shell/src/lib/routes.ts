import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What sellers offer for a product.
 * Only for people with `catalog-ops.offers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/offers'),
      permissionGuard('catalog-ops.offers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Offers',
        resolve: { page: pageLayout('catalog-ops/offers/offers') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/offers/feature-offers'))
            .OffersPage,
      },
      {
        path: 'offer/:id',
        title: 'Offer',
        resolve: { page: pageLayout('catalog-ops/offers/offer') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/offers/feature-offer'))
            .OfferPage,
      },
      {
        path: 'add-an-offer',
        title: 'Add an offer',
        resolve: { page: pageLayout('catalog-ops/offers/add-an-offer') },
        loadComponent: async () =>
          (await import('@marketplace/catalog-ops/offers/feature-add-an-offer'))
            .AddAnOfferPage,
      },
      {
        path: 'offer-competitiveness',
        title: 'Offer competitiveness',
        resolve: {
          page: pageLayout('catalog-ops/offers/offer-competitiveness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/offers/feature-offer-competitiveness'
            )
          ).OfferCompetitivenessPage,
      },
      {
        path: 'update-offers-in-bulk',
        title: 'Update offers in bulk',
        resolve: {
          page: pageLayout('catalog-ops/offers/update-offers-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/offers/feature-update-offers-in-bulk'
            )
          ).UpdateOffersInBulkPage,
      },
    ],
  },
];
