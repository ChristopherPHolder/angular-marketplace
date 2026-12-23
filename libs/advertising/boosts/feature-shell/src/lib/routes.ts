import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * A push for one listing.
 * Only for people with `advertising.boosts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('advertising/boosts'),
      permissionGuard('advertising.boosts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Boost a listing',
        resolve: { page: pageLayout('advertising/boosts/boost-a-listing') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/advertising/boosts/feature-boost-a-listing'
            )
          ).BoostAListingPage,
      },
    ],
  },
];
