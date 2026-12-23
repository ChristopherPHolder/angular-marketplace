import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * The people of a market.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('community/members')],
    children: [
      {
        path: 'member-directory',
        title: 'Member directory',
        resolve: { page: pageLayout('community/members/member-directory') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/community/members/feature-member-directory'
            )
          ).MemberDirectoryPage,
      },
      {
        path: ':id',
        title: 'Member',
        resolve: { page: pageLayout('community/members/member') },
        loadComponent: async () =>
          (await import('@marketplace/community/members/feature-member'))
            .MemberPage,
      },
    ],
  },
];
