import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Things somebody has to do.
 * Only for people with `staff.tasks.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('staff/tasks'), permissionGuard('staff.tasks.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My tasks',
        resolve: { page: pageLayout('staff/tasks/my-tasks') },
        loadComponent: async () =>
          (await import('@marketplace/staff/tasks/feature-my-tasks'))
            .MyTasksPage,
      },
      {
        path: 'task/:id',
        title: 'Task',
        resolve: { page: pageLayout('staff/tasks/task') },
        loadComponent: async () =>
          (await import('@marketplace/staff/tasks/feature-task')).TaskPage,
      },
      {
        path: 'hand-out-a-task',
        title: 'Hand out a task',
        resolve: { page: pageLayout('staff/tasks/hand-out-a-task') },
        loadComponent: async () =>
          (await import('@marketplace/staff/tasks/feature-hand-out-a-task'))
            .HandOutATaskPage,
      },
    ],
  },
];
