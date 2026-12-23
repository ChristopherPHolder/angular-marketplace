import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Tasks in columns, so everybody sees what is next.
 * Only for people with `projects.boards.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/boards'),
      permissionGuard('projects.boards.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Work boards',
        resolve: { page: pageLayout('projects/boards/work-boards') },
        loadComponent: async () =>
          (await import('@marketplace/projects/boards/feature-work-boards'))
            .WorkBoardsPage,
      },
      {
        path: 'work-board/:id',
        title: 'Work board',
        resolve: { page: pageLayout('projects/boards/work-board') },
        loadComponent: async () =>
          (await import('@marketplace/projects/boards/feature-work-board'))
            .WorkBoardPage,
      },
      {
        path: 'create-a-board',
        title: 'Create a board',
        resolve: { page: pageLayout('projects/boards/create-a-board') },
        loadComponent: async () =>
          (await import('@marketplace/projects/boards/feature-create-a-board'))
            .CreateABoardPage,
      },
      {
        path: 'flow-overview',
        title: 'Flow overview',
        resolve: { page: pageLayout('projects/boards/flow-overview') },
        loadComponent: async () =>
          (await import('@marketplace/projects/boards/feature-flow-overview'))
            .FlowOverviewPage,
      },
      {
        path: 'set-work-limits',
        title: 'Set work limits',
        resolve: { page: pageLayout('projects/boards/set-work-limits') },
        loadComponent: async () =>
          (await import('@marketplace/projects/boards/feature-set-work-limits'))
            .SetWorkLimitsPage,
      },
    ],
  },
];
