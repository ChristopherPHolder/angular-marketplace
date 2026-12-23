import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who on the team may do what.
 * Only for people with `operations.roles.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.roles.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Roles',
        resolve: { page: pageLayout('operations/roles/roles') },
        loadComponent: async () =>
          (await import('@marketplace/operations/roles/feature-roles'))
            .RolesPage,
      },
      {
        path: 'role/:id',
        title: 'Role',
        resolve: { page: pageLayout('operations/roles/role') },
        loadComponent: async () =>
          (await import('@marketplace/operations/roles/feature-role')).RolePage,
      },
    ],
  },
];
