import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Phone calls, what was said, and who calls back.
 * Only for people with `helpdesk.calls.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/calls'),
      permissionGuard('helpdesk.calls.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Call log',
        resolve: { page: pageLayout('helpdesk/calls/call-log') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/calls/feature-call-log'))
            .CallLogPage,
      },
      {
        path: 'call-record/:id',
        title: 'Call record',
        resolve: { page: pageLayout('helpdesk/calls/call-record') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/calls/feature-call-record'))
            .CallRecordPage,
      },
      {
        path: 'log-a-call',
        title: 'Log a call',
        resolve: { page: pageLayout('helpdesk/calls/log-a-call') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/calls/feature-log-a-call'))
            .LogACallPage,
      },
      {
        path: 'call-volume',
        title: 'Call volume',
        resolve: { page: pageLayout('helpdesk/calls/call-volume') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/calls/feature-call-volume'))
            .CallVolumePage,
      },
      {
        path: 'schedule-a-callback',
        title: 'Schedule a callback',
        resolve: { page: pageLayout('helpdesk/calls/schedule-a-callback') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/calls/feature-schedule-a-callback'
            )
          ).ScheduleACallbackPage,
      },
    ],
  },
];
