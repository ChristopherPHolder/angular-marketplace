import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Moving data from one place to another.
 * Only for people with `automation.data-flows.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('automation/data-flows'),
      permissionGuard('automation.data-flows.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Data flows',
        resolve: { page: pageLayout('automation/data-flows/data-flows') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/data-flows/feature-data-flows'
            )
          ).DataFlowsPage,
      },
      {
        path: 'data-flow-editor',
        title: 'Data flow editor',
        resolve: { page: pageLayout('automation/data-flows/data-flow-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/data-flows/feature-data-flow-editor'
            )
          ).DataFlowEditorPage,
      },
    ],
  },
];
