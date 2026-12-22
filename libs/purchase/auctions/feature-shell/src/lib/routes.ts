import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Bidding until the time is up.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/auctions')],
    children: [
      {
        path: 'my-bids',
        title: 'My bids',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('purchase/auctions/my-bids') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/auctions/feature-my-bids'))
            .MyBidsPage,
      },
      {
        path: ':id',
        title: 'Auction',
        resolve: { page: pageLayout('purchase/auctions/auction') },
        loadComponent: async () =>
          (await import('@marketplace/purchase/auctions/feature-auction'))
            .AuctionPage,
      },
    ],
  },
];
