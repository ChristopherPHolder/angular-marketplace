import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the launch control of a page show.
 * Only for people with `merchandising.launch-control.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/launch-control'),
      permissionGuard('merchandising.launch-control.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Timed launches',
        resolve: {
          page: pageLayout('merchandising/launch-control/timed-launches'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/launch-control/feature-timed-launches'
            )
          ).TimedLaunchesPage,
      },
      {
        path: 'timed-launch/:id',
        title: 'Timed launch',
        resolve: {
          page: pageLayout('merchandising/launch-control/timed-launch'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/launch-control/feature-timed-launch'
            )
          ).TimedLaunchPage,
      },
      {
        path: 'schedule-a-launch',
        title: 'Schedule a launch',
        resolve: {
          page: pageLayout('merchandising/launch-control/schedule-a-launch'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/launch-control/feature-schedule-a-launch'
            )
          ).ScheduleALaunchPage,
      },
      {
        path: 'launch-readiness',
        title: 'Launch readiness',
        resolve: {
          page: pageLayout('merchandising/launch-control/launch-readiness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/launch-control/feature-launch-readiness'
            )
          ).LaunchReadinessPage,
      },
      {
        path: 'set-a-queue-for-demand',
        title: 'Set a queue for demand',
        resolve: {
          page: pageLayout(
            'merchandising/launch-control/set-a-queue-for-demand',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/launch-control/feature-set-a-queue-for-demand'
            )
          ).SetAQueueForDemandPage,
      },
    ],
  },
];
