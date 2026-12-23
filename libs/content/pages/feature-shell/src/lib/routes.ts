import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/** The pages a market built itself, for everybody. */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('content/pages')],
    children: [
      {
        path: 'page/:slug',
        title: 'Page',
        resolve: { page: pageLayout('content/pages/page') },
        loadComponent: async () =>
          (await import('@marketplace/content/pages/feature-page')).PagePage,
      },
    ],
  },
];
