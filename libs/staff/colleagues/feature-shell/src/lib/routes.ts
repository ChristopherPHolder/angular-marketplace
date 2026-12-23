import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The people you work with.
 * Only for people with `staff.colleagues.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('staff/colleagues'),
      permissionGuard('staff.colleagues.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Colleagues',
        resolve: { page: pageLayout('staff/colleagues/colleagues') },
        loadComponent: async () =>
          (await import('@marketplace/staff/colleagues/feature-colleagues'))
            .ColleaguesPage,
      },
      {
        path: 'colleague/:id',
        title: 'Colleague',
        resolve: { page: pageLayout('staff/colleagues/colleague') },
        loadComponent: async () =>
          (await import('@marketplace/staff/colleagues/feature-colleague'))
            .ColleaguePage,
      },
    ],
  },
];
