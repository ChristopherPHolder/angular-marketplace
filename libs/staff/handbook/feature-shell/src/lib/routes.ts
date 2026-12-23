import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How we work.
 * Only for people with `staff.handbook.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('staff/handbook'),
      permissionGuard('staff.handbook.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Handbook',
        resolve: { page: pageLayout('staff/handbook/handbook') },
        loadComponent: async () =>
          (await import('@marketplace/staff/handbook/feature-handbook'))
            .HandbookPage,
      },
      {
        path: 'handbook-page/:id',
        title: 'Handbook page',
        resolve: { page: pageLayout('staff/handbook/handbook-page') },
        loadComponent: async () =>
          (await import('@marketplace/staff/handbook/feature-handbook-page'))
            .HandbookPagePage,
      },
    ],
  },
];
