import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Agreeing on a price.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/offers'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Make an offer',
        resolve: { page: pageLayout('purchase/offers/make-an-offer') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/offers/feature-make-an-offer'))
            .MakeAnOfferPage,
      },
      {
        path: 'offer/:id',
        title: 'Offer',
        resolve: { page: pageLayout('purchase/offers/offer') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/offers/feature-offer'))
            .OfferPage,
      },
      {
        path: 'my-offers',
        title: 'My offers',
        resolve: { page: pageLayout('purchase/offers/my-offers') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/offers/feature-my-offers'))
            .MyOffersPage,
      },
    ],
  },
];
