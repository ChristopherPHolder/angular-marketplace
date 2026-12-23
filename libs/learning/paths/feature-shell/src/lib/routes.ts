import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Courses in a good order.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('learning/paths'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Learning paths',
        resolve: { page: pageLayout('learning/paths/learning-paths') },
        loadComponent: async () =>
          (await import('@marketplace/learning/paths/feature-learning-paths'))
            .LearningPathsPage,
      },
      {
        path: 'learning-path/:id',
        title: 'Learning path',
        resolve: { page: pageLayout('learning/paths/learning-path') },
        loadComponent: async () =>
          (await import('@marketplace/learning/paths/feature-learning-path'))
            .LearningPathPage,
      },
    ],
  },
];
