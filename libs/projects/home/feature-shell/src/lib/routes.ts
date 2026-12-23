import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Every project, its state and its people.
 * Only for people with `projects.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/home'),
      permissionGuard('projects.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Projects',
        resolve: { page: pageLayout('projects/home/projects') },
        loadComponent: async () =>
          (await import('@marketplace/projects/home/feature-projects'))
            .ProjectsPage,
      },
      {
        path: 'project-page/:id',
        title: 'Project page',
        resolve: { page: pageLayout('projects/home/project-page') },
        loadComponent: async () =>
          (await import('@marketplace/projects/home/feature-project-page'))
            .ProjectPagePage,
      },
      {
        path: 'start-a-project',
        title: 'Start a project',
        resolve: { page: pageLayout('projects/home/start-a-project') },
        loadComponent: async () =>
          (await import('@marketplace/projects/home/feature-start-a-project'))
            .StartAProjectPage,
      },
      {
        path: 'project-portfolio',
        title: 'Project portfolio',
        resolve: { page: pageLayout('projects/home/project-portfolio') },
        loadComponent: async () =>
          (await import('@marketplace/projects/home/feature-project-portfolio'))
            .ProjectPortfolioPage,
      },
      {
        path: 'archive-projects',
        title: 'Archive projects',
        resolve: { page: pageLayout('projects/home/archive-projects') },
        loadComponent: async () =>
          (await import('@marketplace/projects/home/feature-archive-projects'))
            .ArchiveProjectsPage,
      },
    ],
  },
];
