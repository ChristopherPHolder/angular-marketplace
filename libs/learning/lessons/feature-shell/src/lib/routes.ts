import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * One lesson at a time.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('learning/lessons'), signedInGuard],
    children: [
      {
        path: ':id',
        title: 'Lesson',
        resolve: { page: pageLayout('learning/lessons/lesson') },
        loadComponent: async () =>
          (await import('@marketplace/learning/lessons/feature-lesson'))
            .LessonPage,
      },
    ],
  },
];
