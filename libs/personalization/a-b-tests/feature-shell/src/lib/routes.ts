import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Trying two ways and keeping the better.
 * Only for people with `personalization.a-b-tests.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/a-b-tests'),
      permissionGuard('personalization.a-b-tests.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tests',
        resolve: { page: pageLayout('personalization/a-b-tests/tests') },
        loadComponent: async () =>
          (await import('@marketplace/personalization/a-b-tests/feature-tests'))
            .TestsPage,
      },
      {
        path: 'test-result/:id',
        title: 'Test result',
        resolve: { page: pageLayout('personalization/a-b-tests/test-result') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/a-b-tests/feature-test-result'
            )
          ).TestResultPage,
      },
      {
        path: 'plan-a-test',
        title: 'Plan a test',
        resolve: { page: pageLayout('personalization/a-b-tests/plan-a-test') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/a-b-tests/feature-plan-a-test'
            )
          ).PlanATestPage,
      },
      {
        path: 'test-calendar',
        title: 'Test calendar',
        resolve: {
          page: pageLayout('personalization/a-b-tests/test-calendar'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/a-b-tests/feature-test-calendar'
            )
          ).TestCalendarPage,
      },
      {
        path: 'stop-a-test-early',
        title: 'Stop a test early',
        resolve: {
          page: pageLayout('personalization/a-b-tests/stop-a-test-early'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/a-b-tests/feature-stop-a-test-early'
            )
          ).StopATestEarlyPage,
      },
    ],
  },
];
