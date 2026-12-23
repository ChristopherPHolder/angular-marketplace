import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * People who disagree with a decision.
 * Only for people with `trust-safety.appeals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/appeals'),
      permissionGuard('trust-safety.appeals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Appeals',
        resolve: { page: pageLayout('trust-safety/appeals/appeals') },
        loadComponent: async () =>
          (await import('@marketplace/trust-safety/appeals/feature-appeals'))
            .AppealsPage,
      },
      {
        path: 'appeal/:id',
        title: 'Appeal',
        resolve: { page: pageLayout('trust-safety/appeals/appeal') },
        loadComponent: async () =>
          (await import('@marketplace/trust-safety/appeals/feature-appeal'))
            .AppealPage,
      },
      {
        path: 'file-an-appeal',
        title: 'File an appeal',
        resolve: { page: pageLayout('trust-safety/appeals/file-an-appeal') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/appeals/feature-file-an-appeal'
            )
          ).FileAnAppealPage,
      },
      {
        path: 'appeal-outcomes',
        title: 'Appeal outcomes',
        resolve: { page: pageLayout('trust-safety/appeals/appeal-outcomes') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/appeals/feature-appeal-outcomes'
            )
          ).AppealOutcomesPage,
      },
      {
        path: 'decide-an-appeal',
        title: 'Decide an appeal',
        resolve: { page: pageLayout('trust-safety/appeals/decide-an-appeal') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/appeals/feature-decide-an-appeal'
            )
          ).DecideAnAppealPage,
      },
    ],
  },
];
