import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Writing courses for others.
 * Only for people with `learning.course-editor.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('learning/course-editor'),
      permissionGuard('learning.course-editor.view'),
    ],
    children: [
      {
        path: 'lesson-editor',
        title: 'Lesson editor',
        resolve: { page: pageLayout('learning/course-editor/lesson-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/learning/course-editor/feature-lesson-editor'
            )
          ).LessonEditorPage,
      },
      {
        path: 'question-editor',
        title: 'Question editor',
        resolve: { page: pageLayout('learning/course-editor/question-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/learning/course-editor/feature-question-editor'
            )
          ).QuestionEditorPage,
      },
      {
        path: ':id',
        title: 'Course editor',
        resolve: { page: pageLayout('learning/course-editor/course-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/learning/course-editor/feature-course-editor'
            )
          ).CourseEditorPage,
      },
    ],
  },
];
