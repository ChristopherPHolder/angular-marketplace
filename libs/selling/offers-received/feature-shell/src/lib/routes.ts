import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What buyers would pay.
 * Only for people with `selling.offers-received.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/offers-received'),
      permissionGuard('selling.offers-received.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Offers received',
        resolve: {
          page: pageLayout('selling/offers-received/offers-received'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/offers-received/feature-offers-received'
            )
          ).OffersReceivedPage,
      },
      {
        path: 'answer-an-offer/:id',
        title: 'Answer an offer',
        resolve: {
          page: pageLayout('selling/offers-received/answer-an-offer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/offers-received/feature-answer-an-offer'
            )
          ).AnswerAnOfferPage,
      },
    ],
  },
];
