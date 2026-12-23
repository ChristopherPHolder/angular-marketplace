import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the backorders of a page show.
 * Only for people with `fulfilment.backorders.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/backorders'),
      permissionGuard('fulfilment.backorders.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Backorders',
        resolve: { page: pageLayout('fulfilment/backorders/backorders') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/backorders/feature-backorders'
            )
          ).BackordersPage,
      },
      {
        path: 'backorder/:id',
        title: 'Backorder',
        resolve: { page: pageLayout('fulfilment/backorders/backorder') },
        loadComponent: async () =>
          (await import('@marketplace/fulfilment/backorders/feature-backorder'))
            .BackorderPage,
      },
      {
        path: 'offer-a-substitute',
        title: 'Offer a substitute',
        resolve: {
          page: pageLayout('fulfilment/backorders/offer-a-substitute'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/backorders/feature-offer-a-substitute'
            )
          ).OfferASubstitutePage,
      },
      {
        path: 'backorder-ageing',
        title: 'Backorder ageing',
        resolve: { page: pageLayout('fulfilment/backorders/backorder-ageing') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/backorders/feature-backorder-ageing'
            )
          ).BackorderAgeingPage,
      },
      {
        path: 'move-a-promise-date',
        title: 'Move a promise date',
        resolve: {
          page: pageLayout('fulfilment/backorders/move-a-promise-date'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/backorders/feature-move-a-promise-date'
            )
          ).MoveAPromiseDatePage,
      },
    ],
  },
];
