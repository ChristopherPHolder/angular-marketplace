import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Showing what you sell on your own website.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/widgets-for-websites'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Website widgets',
        resolve: {
          page: pageLayout('developers/widgets-for-websites/website-widgets'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/widgets-for-websites/feature-website-widgets'
            )
          ).WebsiteWidgetsPage,
      },
      {
        path: 'website-widget-builder',
        title: 'Website widget builder',
        resolve: {
          page: pageLayout(
            'developers/widgets-for-websites/website-widget-builder',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/widgets-for-websites/feature-website-widget-builder'
            )
          ).WebsiteWidgetBuilderPage,
      },
    ],
  },
];
