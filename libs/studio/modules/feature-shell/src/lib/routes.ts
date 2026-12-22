import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a market has.
 * Only for people with `studio.modules.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.modules.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Modules',
        resolve: { page: pageLayout('studio/modules/modules') },
        loadComponent: async () =>
          (await import('@marketplace/studio/modules/feature-modules'))
            .ModulesPage,
      },
      {
        path: 'module-settings',
        title: 'Module settings',
        resolve: { page: pageLayout('studio/modules/module-settings') },
        loadComponent: async () =>
          (await import('@marketplace/studio/modules/feature-module-settings'))
            .ModuleSettingsPage,
      },
    ],
  },
];
