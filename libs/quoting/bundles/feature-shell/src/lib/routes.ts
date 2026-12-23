import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Products sold together at one price.
 * Only for people with `quoting.bundles.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/bundles'),
      permissionGuard('quoting.bundles.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Quote bundles',
        resolve: { page: pageLayout('quoting/bundles/quote-bundles') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/bundles/feature-quote-bundles'))
            .QuoteBundlesPage,
      },
      {
        path: 'quote-bundle/:id',
        title: 'Quote bundle',
        resolve: { page: pageLayout('quoting/bundles/quote-bundle') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/bundles/feature-quote-bundle'))
            .QuoteBundlePage,
      },
      {
        path: 'compose-a-bundle',
        title: 'Compose a bundle',
        resolve: { page: pageLayout('quoting/bundles/compose-a-bundle') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/bundles/feature-compose-a-bundle'
            )
          ).ComposeABundlePage,
      },
      {
        path: 'bundle-margin',
        title: 'Bundle margin',
        resolve: { page: pageLayout('quoting/bundles/bundle-margin') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/bundles/feature-bundle-margin'))
            .BundleMarginPage,
      },
      {
        path: 'retire-a-bundle',
        title: 'Retire a bundle',
        resolve: { page: pageLayout('quoting/bundles/retire-a-bundle') },
        loadComponent: async () =>
          (await import('@marketplace/quoting/bundles/feature-retire-a-bundle'))
            .RetireABundlePage,
      },
    ],
  },
];
