import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * A record of who did what.
 * Only for people with `identity.activity-trail.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/activity-trail'),
      permissionGuard('identity.activity-trail.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Audit events',
        resolve: { page: pageLayout('identity/activity-trail/audit-events') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/activity-trail/feature-audit-events'
            )
          ).AuditEventsPage,
      },
      {
        path: 'audit-event/:id',
        title: 'Audit event',
        resolve: { page: pageLayout('identity/activity-trail/audit-event') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/activity-trail/feature-audit-event'
            )
          ).AuditEventPage,
      },
      {
        path: 'export-the-trail',
        title: 'Export the trail',
        resolve: {
          page: pageLayout('identity/activity-trail/export-the-trail'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/activity-trail/feature-export-the-trail'
            )
          ).ExportTheTrailPage,
      },
      {
        path: 'activity-overview',
        title: 'Activity overview',
        resolve: {
          page: pageLayout('identity/activity-trail/activity-overview'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/activity-trail/feature-activity-overview'
            )
          ).ActivityOverviewPage,
      },
      {
        path: 'set-a-retention-period',
        title: 'Set a retention period',
        resolve: {
          page: pageLayout('identity/activity-trail/set-a-retention-period'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/activity-trail/feature-set-a-retention-period'
            )
          ).SetARetentionPeriodPage,
      },
    ],
  },
];
