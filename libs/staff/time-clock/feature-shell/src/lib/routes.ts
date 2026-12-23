import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The hours somebody worked.
 * Only for people with `staff.time-clock.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('staff/time-clock'),
      permissionGuard('staff.time-clock.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My hours',
        resolve: { page: pageLayout('staff/time-clock/my-hours') },
        loadComponent: async () =>
          (await import('@marketplace/staff/time-clock/feature-my-hours'))
            .MyHoursPage,
      },
      {
        path: 'correct-my-hours',
        title: 'Correct my hours',
        resolve: { page: pageLayout('staff/time-clock/correct-my-hours') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/staff/time-clock/feature-correct-my-hours'
            )
          ).CorrectMyHoursPage,
      },
    ],
  },
];
