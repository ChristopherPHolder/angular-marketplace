import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * People who come without paying.
 * Only for people with `venues.guest-lists.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/guest-lists'),
      permissionGuard('venues.guest-lists.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Guest list',
        resolve: { page: pageLayout('venues/guest-lists/guest-list') },
        loadComponent: async () =>
          (await import('@marketplace/venues/guest-lists/feature-guest-list'))
            .GuestListPage,
      },
      {
        path: 'invite-guests/:id',
        title: 'Invite guests',
        resolve: { page: pageLayout('venues/guest-lists/invite-guests') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/venues/guest-lists/feature-invite-guests'
            )
          ).InviteGuestsPage,
      },
    ],
  },
];
