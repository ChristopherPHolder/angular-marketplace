import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Measurements and plans of a thing.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/drawings')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Drawing viewer',
        resolve: { page: pageLayout('product/drawings/drawing-viewer') },
        loadComponent: async () =>
          (await import('@marketplace/product/drawings/feature-drawing-viewer'))
            .DrawingViewerPage,
      },
    ],
  },
];
