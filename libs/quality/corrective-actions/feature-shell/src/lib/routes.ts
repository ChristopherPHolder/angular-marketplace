import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Fixing the cause so it does not return.
 * Only for people with `quality.corrective-actions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/corrective-actions'),
      permissionGuard('quality.corrective-actions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Corrective actions',
        resolve: {
          page: pageLayout('quality/corrective-actions/corrective-actions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/corrective-actions/feature-corrective-actions'
            )
          ).CorrectiveActionsPage,
      },
      {
        path: 'corrective-action/:id',
        title: 'Corrective action',
        resolve: {
          page: pageLayout('quality/corrective-actions/corrective-action'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/corrective-actions/feature-corrective-action'
            )
          ).CorrectiveActionPage,
      },
      {
        path: 'open-a-corrective-action',
        title: 'Open a corrective action',
        resolve: {
          page: pageLayout(
            'quality/corrective-actions/open-a-corrective-action',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/corrective-actions/feature-open-a-corrective-action'
            )
          ).OpenACorrectiveActionPage,
      },
      {
        path: 'action-effectiveness',
        title: 'Action effectiveness',
        resolve: {
          page: pageLayout('quality/corrective-actions/action-effectiveness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/corrective-actions/feature-action-effectiveness'
            )
          ).ActionEffectivenessPage,
      },
      {
        path: 'verify-an-action',
        title: 'Verify an action',
        resolve: {
          page: pageLayout('quality/corrective-actions/verify-an-action'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/corrective-actions/feature-verify-an-action'
            )
          ).VerifyAnActionPage,
      },
    ],
  },
];
