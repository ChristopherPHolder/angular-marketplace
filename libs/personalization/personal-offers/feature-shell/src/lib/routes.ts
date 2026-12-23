import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Offers made for one audience.
 * Only for people with `personalization.personal-offers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/personal-offers'),
      permissionGuard('personalization.personal-offers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Personal offers',
        resolve: {
          page: pageLayout('personalization/personal-offers/personal-offers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/personal-offers/feature-personal-offers'
            )
          ).PersonalOffersPage,
      },
      {
        path: 'personal-offer/:id',
        title: 'Personal offer',
        resolve: {
          page: pageLayout('personalization/personal-offers/personal-offer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/personal-offers/feature-personal-offer'
            )
          ).PersonalOfferPage,
      },
      {
        path: 'create-a-personal-offer',
        title: 'Create a personal offer',
        resolve: {
          page: pageLayout(
            'personalization/personal-offers/create-a-personal-offer',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/personal-offers/feature-create-a-personal-offer'
            )
          ).CreateAPersonalOfferPage,
      },
      {
        path: 'offer-redemption',
        title: 'Offer redemption',
        resolve: {
          page: pageLayout('personalization/personal-offers/offer-redemption'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/personal-offers/feature-offer-redemption'
            )
          ).OfferRedemptionPage,
      },
      {
        path: 'cap-offer-spend',
        title: 'Cap offer spend',
        resolve: {
          page: pageLayout('personalization/personal-offers/cap-offer-spend'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/personal-offers/feature-cap-offer-spend'
            )
          ).CapOfferSpendPage,
      },
    ],
  },
];
