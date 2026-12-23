import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Workflows ready to copy.
 * Only for people with `automation.templates.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('automation/templates'),
      permissionGuard('automation.templates.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Workflow templates',
        resolve: {
          page: pageLayout('automation/templates/workflow-templates'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/templates/feature-workflow-templates'
            )
          ).WorkflowTemplatesPage,
      },
      {
        path: 'workflow-template/:id',
        title: 'Workflow template',
        resolve: { page: pageLayout('automation/templates/workflow-template') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/templates/feature-workflow-template'
            )
          ).WorkflowTemplatePage,
      },
    ],
  },
];
