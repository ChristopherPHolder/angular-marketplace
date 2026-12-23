import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How long things are kept.
 * Only for people with `compliance.retention.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/retention'),
      permissionGuard('compliance.retention.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Retention rules',
        resolve: { page: pageLayout('compliance/retention/retention-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/retention/feature-retention-rules'
            )
          ).RetentionRulesPage,
      },
      {
        path: 'edit-a-retention-rule',
        title: 'Edit a retention rule',
        resolve: {
          page: pageLayout('compliance/retention/edit-a-retention-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/retention/feature-edit-a-retention-rule'
            )
          ).EditARetentionRulePage,
      },
    ],
  },
];
