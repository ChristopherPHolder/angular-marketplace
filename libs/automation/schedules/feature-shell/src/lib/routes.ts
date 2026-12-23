import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Things that run at a time.
 * Only for people with `automation.schedules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('automation/schedules'),
      permissionGuard('automation.schedules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Schedules',
        resolve: { page: pageLayout('automation/schedules/schedules') },
        loadComponent: async () =>
          (await import('@marketplace/automation/schedules/feature-schedules'))
            .SchedulesPage,
      },
      {
        path: 'schedule-editor',
        title: 'Schedule editor',
        resolve: { page: pageLayout('automation/schedules/schedule-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/automation/schedules/feature-schedule-editor'
            )
          ).ScheduleEditorPage,
      },
    ],
  },
];
