import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a project may spend, and what it has.
 * Only for people with `projects.project-budgets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/project-budgets'),
      permissionGuard('projects.project-budgets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Project budgets',
        resolve: {
          page: pageLayout('projects/project-budgets/project-budgets'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/project-budgets/feature-project-budgets'
            )
          ).ProjectBudgetsPage,
      },
      {
        path: 'project-budget/:id',
        title: 'Project budget',
        resolve: {
          page: pageLayout('projects/project-budgets/project-budget'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/project-budgets/feature-project-budget'
            )
          ).ProjectBudgetPage,
      },
      {
        path: 'set-a-project-budget',
        title: 'Set a project budget',
        resolve: {
          page: pageLayout('projects/project-budgets/set-a-project-budget'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/project-budgets/feature-set-a-project-budget'
            )
          ).SetAProjectBudgetPage,
      },
      {
        path: 'burn-rate',
        title: 'Burn rate',
        resolve: { page: pageLayout('projects/project-budgets/burn-rate') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/project-budgets/feature-burn-rate'
            )
          ).BurnRatePage,
      },
      {
        path: 'reforecast-a-project',
        title: 'Reforecast a project',
        resolve: {
          page: pageLayout('projects/project-budgets/reforecast-a-project'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/project-budgets/feature-reforecast-a-project'
            )
          ).ReforecastAProjectPage,
      },
    ],
  },
];
