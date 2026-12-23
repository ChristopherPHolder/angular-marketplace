import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Proven starting points for new work.
 * Only for people with `projects.templates.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/templates'),
      permissionGuard('projects.templates.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Project templates',
        resolve: { page: pageLayout('projects/templates/project-templates') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/templates/feature-project-templates'
            )
          ).ProjectTemplatesPage,
      },
      {
        path: 'project-template/:id',
        title: 'Project template',
        resolve: { page: pageLayout('projects/templates/project-template') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/templates/feature-project-template'
            )
          ).ProjectTemplatePage,
      },
      {
        path: 'make-a-project-template',
        title: 'Make a project template',
        resolve: {
          page: pageLayout('projects/templates/make-a-project-template'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/templates/feature-make-a-project-template'
            )
          ).MakeAProjectTemplatePage,
      },
      {
        path: 'template-results',
        title: 'Template results',
        resolve: { page: pageLayout('projects/templates/template-results') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/templates/feature-template-results'
            )
          ).TemplateResultsPage,
      },
      {
        path: 'start-from-a-template',
        title: 'Start from a template',
        resolve: {
          page: pageLayout('projects/templates/start-from-a-template'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/templates/feature-start-from-a-template'
            )
          ).StartFromATemplatePage,
      },
    ],
  },
];
