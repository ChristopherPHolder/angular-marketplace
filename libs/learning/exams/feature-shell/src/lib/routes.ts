import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Showing you know it.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('learning/exams'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Exam',
        resolve: { page: pageLayout('learning/exams/exam') },
        loadComponent: async () =>
          (await import('@marketplace/learning/exams/feature-exam')).ExamPage,
      },
      {
        path: 'exam-result/:id',
        title: 'Exam result',
        resolve: { page: pageLayout('learning/exams/exam-result') },
        loadComponent: async () =>
          (await import('@marketplace/learning/exams/feature-exam-result'))
            .ExamResultPage,
      },
    ],
  },
];
