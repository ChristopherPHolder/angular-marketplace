import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Every course there is.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('learning/catalog'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'All courses',
        resolve: { page: pageLayout('learning/catalog/all-courses') },
        loadComponent: async () =>
          (await import('@marketplace/learning/catalog/feature-all-courses'))
            .AllCoursesPage,
      },
      {
        path: 'course-page/:id',
        title: 'Course page',
        resolve: { page: pageLayout('learning/catalog/course-page') },
        loadComponent: async () =>
          (await import('@marketplace/learning/catalog/feature-course-page'))
            .CoursePagePage,
      },
    ],
  },
];
