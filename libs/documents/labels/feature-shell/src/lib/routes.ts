import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Sticking a name on boxes and folders.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('documents/labels'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Label layouts',
        resolve: { page: pageLayout('documents/labels/label-layouts') },
        loadComponent: async () =>
          (await import('@marketplace/documents/labels/feature-label-layouts'))
            .LabelLayoutsPage,
      },
      {
        path: 'label-designer',
        title: 'Label designer',
        resolve: { page: pageLayout('documents/labels/label-designer') },
        loadComponent: async () =>
          (await import('@marketplace/documents/labels/feature-label-designer'))
            .LabelDesignerPage,
      },
    ],
  },
];
