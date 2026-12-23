import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What teams learned, kept for the next one.
 * Only for people with `projects.lessons.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/lessons'),
      permissionGuard('projects.lessons.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Lessons learned',
        resolve: { page: pageLayout('projects/lessons/lessons-learned') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/lessons/feature-lessons-learned'
            )
          ).LessonsLearnedPage,
      },
      {
        path: 'lesson/:id',
        title: 'Lesson',
        resolve: { page: pageLayout('projects/lessons/lesson') },
        loadComponent: async () =>
          (await import('@marketplace/projects/lessons/feature-lesson'))
            .LessonPage,
      },
      {
        path: 'record-a-lesson',
        title: 'Record a lesson',
        resolve: { page: pageLayout('projects/lessons/record-a-lesson') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/lessons/feature-record-a-lesson'
            )
          ).RecordALessonPage,
      },
      {
        path: 'recurring-themes',
        title: 'Recurring themes',
        resolve: { page: pageLayout('projects/lessons/recurring-themes') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/lessons/feature-recurring-themes'
            )
          ).RecurringThemesPage,
      },
      {
        path: 'propose-an-improvement',
        title: 'Propose an improvement',
        resolve: {
          page: pageLayout('projects/lessons/propose-an-improvement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/lessons/feature-propose-an-improvement'
            )
          ).ProposeAnImprovementPage,
      },
    ],
  },
];
