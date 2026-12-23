import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who in a team has learned what.
 * Only for people with `learning.groups.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('learning/groups'),
      permissionGuard('learning.groups.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Learning groups',
        resolve: { page: pageLayout('learning/groups/learning-groups') },
        loadComponent: async () =>
          (await import('@marketplace/learning/groups/feature-learning-groups'))
            .LearningGroupsPage,
      },
      {
        path: 'learning-group/:id',
        title: 'Learning group',
        resolve: { page: pageLayout('learning/groups/learning-group') },
        loadComponent: async () =>
          (await import('@marketplace/learning/groups/feature-learning-group'))
            .LearningGroupPage,
      },
      {
        path: 'assign-a-course',
        title: 'Assign a course',
        resolve: { page: pageLayout('learning/groups/assign-a-course') },
        loadComponent: async () =>
          (await import('@marketplace/learning/groups/feature-assign-a-course'))
            .AssignACoursePage,
      },
    ],
  },
];
