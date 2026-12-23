import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Courses people take.
 * Only for people with `staff.training.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('staff/training'),
      permissionGuard('staff.training.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Courses',
        resolve: { page: pageLayout('staff/training/courses') },
        loadComponent: async () =>
          (await import('@marketplace/staff/training/feature-courses'))
            .CoursesPage,
      },
      {
        path: 'course/:id',
        title: 'Course',
        resolve: { page: pageLayout('staff/training/course') },
        loadComponent: async () =>
          (await import('@marketplace/staff/training/feature-course'))
            .CoursePage,
      },
    ],
  },
];
