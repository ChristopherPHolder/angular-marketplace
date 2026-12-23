import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The rules of the programme, in words members accept.
 * Only for people with `rewards.program-terms.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/program-terms'),
      permissionGuard('rewards.program-terms.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Program terms',
        resolve: { page: pageLayout('rewards/program-terms/program-terms') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/program-terms/feature-program-terms'
            )
          ).ProgramTermsPage,
      },
      {
        path: 'program-term/:id',
        title: 'Program term',
        resolve: { page: pageLayout('rewards/program-terms/program-term') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/program-terms/feature-program-term'
            )
          ).ProgramTermPage,
      },
      {
        path: 'publish-new-terms',
        title: 'Publish new terms',
        resolve: {
          page: pageLayout('rewards/program-terms/publish-new-terms'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/program-terms/feature-publish-new-terms'
            )
          ).PublishNewTermsPage,
      },
      {
        path: 'acceptance-rate',
        title: 'Acceptance rate',
        resolve: { page: pageLayout('rewards/program-terms/acceptance-rate') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/program-terms/feature-acceptance-rate'
            )
          ).AcceptanceRatePage,
      },
      {
        path: 'notify-members-of-a-change',
        title: 'Notify members of a change',
        resolve: {
          page: pageLayout('rewards/program-terms/notify-members-of-a-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/program-terms/feature-notify-members-of-a-change'
            )
          ).NotifyMembersOfAChangePage,
      },
    ],
  },
];
