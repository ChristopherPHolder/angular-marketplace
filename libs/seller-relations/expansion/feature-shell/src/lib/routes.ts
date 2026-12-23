import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Taking good sellers to more markets.
 * Only for people with `seller-relations.expansion.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/expansion'),
      permissionGuard('seller-relations.expansion.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cross-market invitations',
        resolve: {
          page: pageLayout(
            'seller-relations/expansion/cross-market-invitations',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/expansion/feature-cross-market-invitations'
            )
          ).CrossMarketInvitationsPage,
      },
      {
        path: 'expansion-case/:id',
        title: 'Expansion case',
        resolve: {
          page: pageLayout('seller-relations/expansion/expansion-case'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/expansion/feature-expansion-case'
            )
          ).ExpansionCasePage,
      },
      {
        path: 'invite-a-seller-to-a-market',
        title: 'Invite a seller to a market',
        resolve: {
          page: pageLayout(
            'seller-relations/expansion/invite-a-seller-to-a-market',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/expansion/feature-invite-a-seller-to-a-market'
            )
          ).InviteASellerToAMarketPage,
      },
      {
        path: 'expansion-results',
        title: 'Expansion results',
        resolve: {
          page: pageLayout('seller-relations/expansion/expansion-results'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/expansion/feature-expansion-results'
            )
          ).ExpansionResultsPage,
      },
      {
        path: 'copy-listings-to-a-market',
        title: 'Copy listings to a market',
        resolve: {
          page: pageLayout(
            'seller-relations/expansion/copy-listings-to-a-market',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/expansion/feature-copy-listings-to-a-market'
            )
          ).CopyListingsToAMarketPage,
      },
    ],
  },
];
