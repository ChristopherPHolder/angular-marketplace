import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Answers without waiting.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('communication/help')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Help home',
        resolve: { page: pageLayout('communication/help/help-home') },
        loadComponent: async () =>
          (await import('@marketplace/communication/help/feature-help-home'))
            .HelpHomePage,
      },
      {
        path: 'help-topic/:id',
        title: 'Help topic',
        resolve: { page: pageLayout('communication/help/help-topic') },
        loadComponent: async () =>
          (await import('@marketplace/communication/help/feature-help-topic'))
            .HelpTopicPage,
      },
      {
        path: 'help-article/:id',
        title: 'Help article',
        resolve: { page: pageLayout('communication/help/help-article') },
        loadComponent: async () =>
          (await import('@marketplace/communication/help/feature-help-article'))
            .HelpArticlePage,
      },
    ],
  },
];
