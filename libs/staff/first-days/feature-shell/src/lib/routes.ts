import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Starting well in a new job.
 * Only for people with `staff.first-days.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('staff/first-days'),
      permissionGuard('staff.first-days.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'First days',
        resolve: { page: pageLayout('staff/first-days/first-days') },
        loadComponent: async () =>
          (await import('@marketplace/staff/first-days/feature-first-days'))
            .FirstDaysPage,
      },
      {
        path: 'first-days-plan/:id',
        title: 'First days plan',
        resolve: { page: pageLayout('staff/first-days/first-days-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/staff/first-days/feature-first-days-plan'
            )
          ).FirstDaysPlanPage,
      },
    ],
  },
];
