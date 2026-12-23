import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Catalogues, flyers and labels for paper.
 * Only for people with `content.print.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/print'),
      permissionGuard('content.print.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Print layouts',
        resolve: { page: pageLayout('content/print/print-layouts') },
        loadComponent: async () =>
          (await import('@marketplace/content/print/feature-print-layouts'))
            .PrintLayoutsPage,
      },
      {
        path: 'print-editor/:id',
        title: 'Print editor',
        resolve: { page: pageLayout('content/print/print-editor') },
        loadComponent: async () =>
          (await import('@marketplace/content/print/feature-print-editor'))
            .PrintEditorPage,
      },
    ],
  },
];
