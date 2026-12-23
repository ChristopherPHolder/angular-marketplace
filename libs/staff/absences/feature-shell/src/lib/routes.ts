import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Days somebody is away.
 * Only for people with `staff.absences.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('staff/absences'),
      permissionGuard('staff.absences.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Absences',
        resolve: { page: pageLayout('staff/absences/absences') },
        loadComponent: async () =>
          (await import('@marketplace/staff/absences/feature-absences'))
            .AbsencesPage,
      },
      {
        path: 'absence/:id',
        title: 'Absence',
        resolve: { page: pageLayout('staff/absences/absence') },
        loadComponent: async () =>
          (await import('@marketplace/staff/absences/feature-absence'))
            .AbsencePage,
      },
      {
        path: 'ask-for-time-off',
        title: 'Ask for time off',
        resolve: { page: pageLayout('staff/absences/ask-for-time-off') },
        loadComponent: async () =>
          (await import('@marketplace/staff/absences/feature-ask-for-time-off'))
            .AskForTimeOffPage,
      },
    ],
  },
];
