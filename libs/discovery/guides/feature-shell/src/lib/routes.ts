import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Advice that helps people choose.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('discovery/guides')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Guides and advice',
        resolve: { page: pageLayout('discovery/guides/guide-index') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/guides/feature-guide-index'))
            .GuideIndexPage,
      },
      {
        path: 'guide/:id',
        title: 'Guide',
        resolve: { page: pageLayout('discovery/guides/guide') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/guides/feature-guide'))
            .GuidePage,
      },
      {
        path: 'guide-topic/:id',
        title: 'Guide topic',
        resolve: { page: pageLayout('discovery/guides/guide-topic') },
        loadComponent: async () =>
          (await import('@marketplace/discovery/guides/feature-guide-topic'))
            .GuideTopicPage,
      },
    ],
  },
];
