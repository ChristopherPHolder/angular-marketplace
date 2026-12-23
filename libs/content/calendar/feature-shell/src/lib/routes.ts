import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * When what gets published.
 * Only for people with `content.calendar.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/calendar'),
      permissionGuard('content.calendar.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Content calendar',
        resolve: { page: pageLayout('content/calendar/content-calendar') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/content/calendar/feature-content-calendar'
            )
          ).ContentCalendarPage,
      },
    ],
  },
];
