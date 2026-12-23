import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Ordering before the shelf is empty.
 * Only for people with `purchasing.reordering.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/reordering'),
      permissionGuard('purchasing.reordering.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'What to reorder',
        resolve: { page: pageLayout('purchasing/reordering/what-to-reorder') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/reordering/feature-what-to-reorder'
            )
          ).WhatToReorderPage,
      },
      {
        path: 'reorder-rules',
        title: 'Reorder rules',
        resolve: { page: pageLayout('purchasing/reordering/reorder-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/reordering/feature-reorder-rules'
            )
          ).ReorderRulesPage,
      },
    ],
  },
];
