import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Trying what you just learned.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('learning/exercises'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Exercise',
        resolve: { page: pageLayout('learning/exercises/exercise') },
        loadComponent: async () =>
          (await import('@marketplace/learning/exercises/feature-exercise'))
            .ExercisePage,
      },
      {
        path: 'exercise-result/:id',
        title: 'Exercise result',
        resolve: { page: pageLayout('learning/exercises/exercise-result') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/learning/exercises/feature-exercise-result'
            )
          ).ExerciseResultPage,
      },
    ],
  },
];
