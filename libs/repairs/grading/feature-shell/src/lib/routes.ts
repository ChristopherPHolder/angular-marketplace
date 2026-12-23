import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Saying how good a used thing is.
 * Only for people with `repairs.grading.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/grading'),
      permissionGuard('repairs.grading.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Items to grade',
        resolve: { page: pageLayout('repairs/grading/items-to-grade') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/grading/feature-items-to-grade'))
            .ItemsToGradePage,
      },
      {
        path: 'grade-an-item',
        title: 'Grade an item',
        resolve: { page: pageLayout('repairs/grading/grade-an-item') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/grading/feature-grade-an-item'))
            .GradeAnItemPage,
      },
    ],
  },
];
