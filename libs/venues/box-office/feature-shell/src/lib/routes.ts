import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Selling where people stand in front of you.
 * Only for people with `venues.box-office.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/box-office'),
      permissionGuard('venues.box-office.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Box office',
        resolve: { page: pageLayout('venues/box-office/box-office') },
        loadComponent: async () =>
          (await import('@marketplace/venues/box-office/feature-box-office'))
            .BoxOfficePage,
      },
      {
        path: 'sell-at-the-door/:id',
        title: 'Sell at the door',
        resolve: { page: pageLayout('venues/box-office/sell-at-the-door') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/venues/box-office/feature-sell-at-the-door'
            )
          ).SellAtTheDoorPage,
      },
    ],
  },
];
