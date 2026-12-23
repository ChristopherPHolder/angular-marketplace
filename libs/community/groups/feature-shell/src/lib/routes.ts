import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * People who share something.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('community/groups')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Groups',
        resolve: { page: pageLayout('community/groups/groups') },
        loadComponent: async () =>
          (await import('@marketplace/community/groups/feature-groups'))
            .GroupsPage,
      },
      {
        path: 'group/:id',
        title: 'Group',
        resolve: { page: pageLayout('community/groups/group') },
        loadComponent: async () =>
          (await import('@marketplace/community/groups/feature-group'))
            .GroupPage,
      },
    ],
  },
];
