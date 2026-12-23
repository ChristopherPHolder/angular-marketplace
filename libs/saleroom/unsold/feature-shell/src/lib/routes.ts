import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What did not sell.
 * Only for people with `saleroom.unsold.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/unsold'),
      permissionGuard('saleroom.unsold.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Unsold lots',
        resolve: { page: pageLayout('saleroom/unsold/unsold-lots') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/unsold/feature-unsold-lots'))
            .UnsoldLotsPage,
      },
      {
        path: 'offer-after-the-sale',
        title: 'Offer after the sale',
        resolve: { page: pageLayout('saleroom/unsold/offer-after-the-sale') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/unsold/feature-offer-after-the-sale'
            )
          ).OfferAfterTheSalePage,
      },
    ],
  },
];
