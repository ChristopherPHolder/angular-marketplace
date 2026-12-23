import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Meetings, their notes and what was decided.
 * Only for people with `projects.meetings.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/meetings'),
      permissionGuard('projects.meetings.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Meetings',
        resolve: { page: pageLayout('projects/meetings/meetings') },
        loadComponent: async () =>
          (await import('@marketplace/projects/meetings/feature-meetings'))
            .MeetingsPage,
      },
      {
        path: 'meeting-record/:id',
        title: 'Meeting record',
        resolve: { page: pageLayout('projects/meetings/meeting-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/meetings/feature-meeting-record'
            )
          ).MeetingRecordPage,
      },
      {
        path: 'plan-a-meeting',
        title: 'Plan a meeting',
        resolve: { page: pageLayout('projects/meetings/plan-a-meeting') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/meetings/feature-plan-a-meeting'
            )
          ).PlanAMeetingPage,
      },
      {
        path: 'meeting-load',
        title: 'Meeting load',
        resolve: { page: pageLayout('projects/meetings/meeting-load') },
        loadComponent: async () =>
          (await import('@marketplace/projects/meetings/feature-meeting-load'))
            .MeetingLoadPage,
      },
      {
        path: 'record-decisions',
        title: 'Record decisions',
        resolve: { page: pageLayout('projects/meetings/record-decisions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/meetings/feature-record-decisions'
            )
          ).RecordDecisionsPage,
      },
    ],
  },
];
