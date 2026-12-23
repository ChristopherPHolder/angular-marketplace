import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Hours spent, checked and added up.
 * Only for people with `projects.time-on-projects.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/time-on-projects'),
      permissionGuard('projects.time-on-projects.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Project hours',
        resolve: {
          page: pageLayout('projects/time-on-projects/project-hours'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/time-on-projects/feature-project-hours'
            )
          ).ProjectHoursPage,
      },
      {
        path: 'hour-record/:id',
        title: 'Hour record',
        resolve: { page: pageLayout('projects/time-on-projects/hour-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/time-on-projects/feature-hour-record'
            )
          ).HourRecordPage,
      },
      {
        path: 'log-project-hours',
        title: 'Log project hours',
        resolve: {
          page: pageLayout('projects/time-on-projects/log-project-hours'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/time-on-projects/feature-log-project-hours'
            )
          ).LogProjectHoursPage,
      },
      {
        path: 'hours-by-project',
        title: 'Hours by project',
        resolve: {
          page: pageLayout('projects/time-on-projects/hours-by-project'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/time-on-projects/feature-hours-by-project'
            )
          ).HoursByProjectPage,
      },
      {
        path: 'approve-project-hours',
        title: 'Approve project hours',
        resolve: {
          page: pageLayout('projects/time-on-projects/approve-project-hours'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/time-on-projects/feature-approve-project-hours'
            )
          ).ApproveProjectHoursPage,
      },
    ],
  },
];
