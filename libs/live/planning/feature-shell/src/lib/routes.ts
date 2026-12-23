import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Preparing a show.
 * Only for people with `live.planning.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('live/planning'),
      permissionGuard('live.planning.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My shows',
        resolve: { page: pageLayout('live/planning/my-shows') },
        loadComponent: async () =>
          (await import('@marketplace/live/planning/feature-my-shows'))
            .MyShowsPage,
      },
      {
        path: 'plan-a-show',
        title: 'Plan a show',
        resolve: { page: pageLayout('live/planning/plan-a-show') },
        loadComponent: async () =>
          (await import('@marketplace/live/planning/feature-plan-a-show'))
            .PlanAShowPage,
      },
      {
        path: 'show-script',
        title: 'Show script',
        resolve: { page: pageLayout('live/planning/show-script') },
        loadComponent: async () =>
          (await import('@marketplace/live/planning/feature-show-script'))
            .ShowScriptPage,
      },
    ],
  },
];
