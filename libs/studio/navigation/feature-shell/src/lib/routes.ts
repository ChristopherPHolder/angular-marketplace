import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The menus of a market.
 * Only for people with `studio.navigation.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.navigation.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Menus',
        resolve: { page: pageLayout('studio/navigation/menus') },
        loadComponent: async () =>
          (await import('@marketplace/studio/navigation/feature-menus'))
            .MenusPage,
      },
      {
        path: 'menu-editor',
        title: 'Menu editor',
        resolve: { page: pageLayout('studio/navigation/menu-editor') },
        loadComponent: async () =>
          (await import('@marketplace/studio/navigation/feature-menu-editor'))
            .MenuEditorPage,
      },
    ],
  },
];
