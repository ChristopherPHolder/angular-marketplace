import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who may bid.
 * Only for people with `saleroom.bidders.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/bidders'),
      permissionGuard('saleroom.bidders.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Bidders',
        resolve: { page: pageLayout('saleroom/bidders/bidders') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/bidders/feature-bidders'))
            .BiddersPage,
      },
      {
        path: 'bidder/:id',
        title: 'Bidder',
        resolve: { page: pageLayout('saleroom/bidders/bidder') },
        loadComponent: async () =>
          (await import('@marketplace/saleroom/bidders/feature-bidder'))
            .BidderPage,
      },
      {
        path: 'register-to-bid',
        title: 'Register to bid',
        resolve: { page: pageLayout('saleroom/bidders/register-to-bid') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/bidders/feature-register-to-bid'
            )
          ).RegisterToBidPage,
      },
    ],
  },
];
