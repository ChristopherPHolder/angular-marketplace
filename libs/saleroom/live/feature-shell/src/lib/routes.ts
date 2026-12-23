import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The sale while it runs.
 * Only for people with `saleroom.live.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/live'),
      permissionGuard('saleroom.live.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Live saleroom',
        resolve: { page: pageLayout('saleroom/live/live-saleroom') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/live/feature-live-saleroom'))
            .LiveSaleroomPage,
      },
      {
        path: 'auctioneer-desk',
        title: 'Auctioneer desk',
        resolve: { page: pageLayout('saleroom/live/auctioneer-desk') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/live/feature-auctioneer-desk'))
            .AuctioneerDeskPage,
      },
    ],
  },
];
