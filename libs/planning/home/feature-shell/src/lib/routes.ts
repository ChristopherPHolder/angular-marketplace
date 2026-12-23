import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The rounds in which demand, stock and money are agreed.
 * Only for people with `planning.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/home'),
      permissionGuard('planning.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Planning cycles',
        resolve: { page: pageLayout('planning/home/planning-cycles') },
        loadComponent: async () =>
          (await import('@marketplace/planning/home/feature-planning-cycles'))
            .PlanningCyclesPage,
      },
      {
        path: 'planning-cycle/:id',
        title: 'Planning cycle',
        resolve: { page: pageLayout('planning/home/planning-cycle') },
        loadComponent: async () =>
          (await import('@marketplace/planning/home/feature-planning-cycle'))
            .PlanningCyclePage,
      },
      {
        path: 'open-a-planning-cycle',
        title: 'Open a planning cycle',
        resolve: { page: pageLayout('planning/home/open-a-planning-cycle') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/home/feature-open-a-planning-cycle'
            )
          ).OpenAPlanningCyclePage,
      },
      {
        path: 'planning-overview',
        title: 'Planning overview',
        resolve: { page: pageLayout('planning/home/planning-overview') },
        loadComponent: async () =>
          (await import('@marketplace/planning/home/feature-planning-overview'))
            .PlanningOverviewPage,
      },
      {
        path: 'lock-a-cycle',
        title: 'Lock a cycle',
        resolve: { page: pageLayout('planning/home/lock-a-cycle') },
        loadComponent: async () =>
          (await import('@marketplace/planning/home/feature-lock-a-cycle'))
            .LockACyclePage,
      },
    ],
  },
];
