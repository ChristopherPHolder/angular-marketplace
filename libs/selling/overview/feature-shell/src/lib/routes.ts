import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * A seller's day.
 * Only for people with `selling.overview.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/overview'),
      permissionGuard('selling.overview.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller home',
        resolve: { page: pageLayout('selling/overview/seller-home') },
        loadComponent: async () =>
          (await import('@marketplace/selling/overview/feature-seller-home'))
            .SellerHomePage,
      },
    ],
  },
];
