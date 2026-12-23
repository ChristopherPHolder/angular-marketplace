import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Auctions in which suppliers bid the price down.
 * Only for people with `sourcing.reverse-auctions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/reverse-auctions'),
      permissionGuard('sourcing.reverse-auctions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Reverse auctions',
        resolve: {
          page: pageLayout('sourcing/reverse-auctions/reverse-auctions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/reverse-auctions/feature-reverse-auctions'
            )
          ).ReverseAuctionsPage,
      },
      {
        path: 'reverse-auction/:id',
        title: 'Reverse auction',
        resolve: {
          page: pageLayout('sourcing/reverse-auctions/reverse-auction'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/reverse-auctions/feature-reverse-auction'
            )
          ).ReverseAuctionPage,
      },
      {
        path: 'set-up-a-reverse-auction',
        title: 'Set up a reverse auction',
        resolve: {
          page: pageLayout(
            'sourcing/reverse-auctions/set-up-a-reverse-auction',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/reverse-auctions/feature-set-up-a-reverse-auction'
            )
          ).SetUpAReverseAuctionPage,
      },
      {
        path: 'auction-savings',
        title: 'Auction savings',
        resolve: {
          page: pageLayout('sourcing/reverse-auctions/auction-savings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/reverse-auctions/feature-auction-savings'
            )
          ).AuctionSavingsPage,
      },
      {
        path: 'invite-bidders-to-compete',
        title: 'Invite bidders to compete',
        resolve: {
          page: pageLayout(
            'sourcing/reverse-auctions/invite-bidders-to-compete',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/reverse-auctions/feature-invite-bidders-to-compete'
            )
          ).InviteBiddersToCompetePage,
      },
    ],
  },
];
