import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Numbers the teams aim for.
 * Only for people with `reporting.targets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/targets'),
      permissionGuard('reporting.targets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Targets',
        resolve: { page: pageLayout('reporting/targets/targets') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/targets/feature-targets'))
            .TargetsPage,
      },
      {
        path: 'target/:id',
        title: 'Target',
        resolve: { page: pageLayout('reporting/targets/target') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/targets/feature-target'))
            .TargetPage,
      },
      {
        path: 'set-a-target',
        title: 'Set a target',
        resolve: { page: pageLayout('reporting/targets/set-a-target') },
        loadComponent: async () =>
          (await import('@marketplace/reporting/targets/feature-set-a-target'))
            .SetATargetPage,
      },
      {
        path: 'target-progress',
        title: 'Target progress',
        resolve: { page: pageLayout('reporting/targets/target-progress') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/targets/feature-target-progress'
            )
          ).TargetProgressPage,
      },
      {
        path: 'revise-a-target',
        title: 'Revise a target',
        resolve: { page: pageLayout('reporting/targets/revise-a-target') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/targets/feature-revise-a-target'
            )
          ).ReviseATargetPage,
      },
    ],
  },
];
