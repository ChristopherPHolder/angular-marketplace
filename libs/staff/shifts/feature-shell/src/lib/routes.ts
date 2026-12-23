import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who works when.
 * Only for people with `staff.shifts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('staff/shifts'),
      permissionGuard('staff.shifts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Shift plan',
        resolve: { page: pageLayout('staff/shifts/shift-plan') },
        loadComponent: async () =>
          (await import('@marketplace/staff/shifts/feature-shift-plan'))
            .ShiftPlanPage,
      },
      {
        path: 'shift/:id',
        title: 'Shift',
        resolve: { page: pageLayout('staff/shifts/shift') },
        loadComponent: async () =>
          (await import('@marketplace/staff/shifts/feature-shift')).ShiftPage,
      },
      {
        path: 'plan-a-shift',
        title: 'Plan a shift',
        resolve: { page: pageLayout('staff/shifts/plan-a-shift') },
        loadComponent: async () =>
          (await import('@marketplace/staff/shifts/feature-plan-a-shift'))
            .PlanAShiftPage,
      },
    ],
  },
];
