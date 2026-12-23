import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What happens by itself.
 * Only for people with `automation.workflows.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('automation.workflows.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Workflows',
        resolve: { page: pageLayout('automation/workflows/workflows') },
        loadComponent: async () =>
          (await import('@marketplace/automation/workflows/feature-workflows'))
            .WorkflowsPage,
      },
      {
        path: ':id',
        title: 'Workflow',
        resolve: { page: pageLayout('automation/workflows/workflow-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/workflows/feature-workflow-editor'
            )
          ).WorkflowEditorPage,
      },
      {
        path: ':id/versions',
        title: 'Versions of a workflow',
        resolve: { page: pageLayout('automation/workflows/workflow-versions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/workflows/feature-workflow-versions'
            )
          ).WorkflowVersionsPage,
      },
    ],
  },
];
