import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Keeping rooms clean, round by round.
 * Only for people with `facilities.cleaning.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/cleaning'),
      permissionGuard('facilities.cleaning.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cleaning rounds',
        resolve: { page: pageLayout('facilities/cleaning/cleaning-rounds') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/cleaning/feature-cleaning-rounds'
            )
          ).CleaningRoundsPage,
      },
      {
        path: 'cleaning-round/:id',
        title: 'Cleaning round',
        resolve: { page: pageLayout('facilities/cleaning/cleaning-round') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/cleaning/feature-cleaning-round'
            )
          ).CleaningRoundPage,
      },
      {
        path: 'plan-a-cleaning-round',
        title: 'Plan a cleaning round',
        resolve: {
          page: pageLayout('facilities/cleaning/plan-a-cleaning-round'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/cleaning/feature-plan-a-cleaning-round'
            )
          ).PlanACleaningRoundPage,
      },
      {
        path: 'round-completion',
        title: 'Round completion',
        resolve: { page: pageLayout('facilities/cleaning/round-completion') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/cleaning/feature-round-completion'
            )
          ).RoundCompletionPage,
      },
      {
        path: 'report-a-spill',
        title: 'Report a spill',
        resolve: { page: pageLayout('facilities/cleaning/report-a-spill') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/cleaning/feature-report-a-spill'
            )
          ).ReportASpillPage,
      },
    ],
  },
];
