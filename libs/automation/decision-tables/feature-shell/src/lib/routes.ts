import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Rules as rows, that anybody can read.
 * Only for people with `automation.decision-tables.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('automation/decision-tables'),
      permissionGuard('automation.decision-tables.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Decision tables',
        resolve: {
          page: pageLayout('automation/decision-tables/decision-tables'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/decision-tables/feature-decision-tables'
            )
          ).DecisionTablesPage,
      },
      {
        path: 'decision-table-editor',
        title: 'Decision table editor',
        resolve: {
          page: pageLayout('automation/decision-tables/decision-table-editor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/decision-tables/feature-decision-table-editor'
            )
          ).DecisionTableEditorPage,
      },
    ],
  },
];
