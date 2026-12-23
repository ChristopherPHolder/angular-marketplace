import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who works in a shop.
 * Only for people with `selling.team.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/team'),
      permissionGuard('selling.team.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Team',
        resolve: { page: pageLayout('selling/team/team') },
        loadComponent: async () =>
          (await import('@marketplace/selling/team/feature-team')).TeamPage,
      },
      {
        path: 'team-roles',
        title: 'Team roles',
        resolve: { page: pageLayout('selling/team/team-roles') },
        loadComponent: async () =>
          (await import('@marketplace/selling/team/feature-team-roles'))
            .TeamRolesPage,
      },
    ],
  },
];
