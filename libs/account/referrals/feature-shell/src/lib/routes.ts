import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Bringing friends.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('account/referrals'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Invite friends',
        resolve: { page: pageLayout('account/referrals/invite-friends') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/account/referrals/feature-invite-friends'
            )
          ).InviteFriendsPage,
      },
    ],
  },
];
