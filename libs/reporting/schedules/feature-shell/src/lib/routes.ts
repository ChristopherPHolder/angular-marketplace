import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Reports that arrive by themselves.
 * Only for people with `reporting.schedules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/schedules'),
      permissionGuard('reporting.schedules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Scheduled reports',
        resolve: { page: pageLayout('reporting/schedules/scheduled-reports') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/schedules/feature-scheduled-reports'
            )
          ).ScheduledReportsPage,
      },
      {
        path: 'scheduled-report/:id',
        title: 'Scheduled report',
        resolve: { page: pageLayout('reporting/schedules/scheduled-report') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/schedules/feature-scheduled-report'
            )
          ).ScheduledReportPage,
      },
      {
        path: 'schedule-a-report',
        title: 'Schedule a report',
        resolve: { page: pageLayout('reporting/schedules/schedule-a-report') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/schedules/feature-schedule-a-report'
            )
          ).ScheduleAReportPage,
      },
      {
        path: 'delivery-success',
        title: 'Delivery success',
        resolve: { page: pageLayout('reporting/schedules/delivery-success') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/schedules/feature-delivery-success'
            )
          ).DeliverySuccessPage,
      },
      {
        path: 'add-recipients',
        title: 'Add recipients',
        resolve: { page: pageLayout('reporting/schedules/add-recipients') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/schedules/feature-add-recipients'
            )
          ).AddRecipientsPage,
      },
    ],
  },
];
