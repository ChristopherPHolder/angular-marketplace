import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Your day at work.
 * Only for people with `staff.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('staff/today'), permissionGuard('staff.today.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My work day',
        resolve: { page: pageLayout('staff/today/my-work-day') },
        loadComponent: async () =>
          (await import('@marketplace/staff/today/feature-my-work-day'))
            .MyWorkDayPage,
      },
    ],
  },
];
