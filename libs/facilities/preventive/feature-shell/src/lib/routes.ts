import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Service before things break.
 * Only for people with `facilities.preventive.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/preventive'),
      permissionGuard('facilities.preventive.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Maintenance schedules',
        resolve: {
          page: pageLayout('facilities/preventive/maintenance-schedules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/preventive/feature-maintenance-schedules'
            )
          ).MaintenanceSchedulesPage,
      },
      {
        path: 'maintenance-schedule/:id',
        title: 'Maintenance schedule',
        resolve: {
          page: pageLayout('facilities/preventive/maintenance-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/preventive/feature-maintenance-schedule'
            )
          ).MaintenanceSchedulePage,
      },
      {
        path: 'create-a-maintenance-schedule',
        title: 'Create a maintenance schedule',
        resolve: {
          page: pageLayout(
            'facilities/preventive/create-a-maintenance-schedule',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/preventive/feature-create-a-maintenance-schedule'
            )
          ).CreateAMaintenanceSchedulePage,
      },
      {
        path: 'schedule-compliance',
        title: 'Schedule compliance',
        resolve: {
          page: pageLayout('facilities/preventive/schedule-compliance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/preventive/feature-schedule-compliance'
            )
          ).ScheduleCompliancePage,
      },
      {
        path: 'skip-a-service',
        title: 'Skip a service',
        resolve: { page: pageLayout('facilities/preventive/skip-a-service') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/preventive/feature-skip-a-service'
            )
          ).SkipAServicePage,
      },
    ],
  },
];
