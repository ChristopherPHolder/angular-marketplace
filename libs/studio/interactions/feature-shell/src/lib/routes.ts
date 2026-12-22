import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How a market reacts.
 * Only for people with `studio.interactions.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('studio.interactions.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Interaction settings',
        resolve: {
          page: pageLayout('studio/interactions/interaction-settings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/studio/interactions/feature-interaction-settings'
            )
          ).InteractionSettingsPage,
      },
    ],
  },
];
