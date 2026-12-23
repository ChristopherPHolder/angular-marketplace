import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Events where suppliers compete for business.
 * Only for people with `sourcing.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/home'),
      permissionGuard('sourcing.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sourcing events',
        resolve: { page: pageLayout('sourcing/home/sourcing-events') },
        loadComponent: async () =>
          (await import('@marketplace/sourcing/home/feature-sourcing-events'))
            .SourcingEventsPage,
      },
      {
        path: 'sourcing-event/:id',
        title: 'Sourcing event',
        resolve: { page: pageLayout('sourcing/home/sourcing-event') },
        loadComponent: async () =>
          (await import('@marketplace/sourcing/home/feature-sourcing-event'))
            .SourcingEventPage,
      },
      {
        path: 'start-a-sourcing-event',
        title: 'Start a sourcing event',
        resolve: { page: pageLayout('sourcing/home/start-a-sourcing-event') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/home/feature-start-a-sourcing-event'
            )
          ).StartASourcingEventPage,
      },
      {
        path: 'sourcing-overview',
        title: 'Sourcing overview',
        resolve: { page: pageLayout('sourcing/home/sourcing-overview') },
        loadComponent: async () =>
          (await import('@marketplace/sourcing/home/feature-sourcing-overview'))
            .SourcingOverviewPage,
      },
      {
        path: 'clone-a-sourcing-event',
        title: 'Clone a sourcing event',
        resolve: { page: pageLayout('sourcing/home/clone-a-sourcing-event') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/home/feature-clone-a-sourcing-event'
            )
          ).CloneASourcingEventPage,
      },
    ],
  },
];
