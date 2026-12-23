import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Looking and listening before buying.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/samples')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sample viewer',
        resolve: { page: pageLayout('product/samples/sample-viewer') },
        loadComponent: async () =>
          (await import('@marketplace/product/samples/feature-sample-viewer'))
            .SampleViewerPage,
      },
    ],
  },
];
