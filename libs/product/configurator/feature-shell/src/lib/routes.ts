import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Putting something together from parts.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('product/configurator')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Build your own',
        resolve: { page: pageLayout('product/configurator/build-your-own') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/configurator/feature-build-your-own'
            )
          ).BuildYourOwnPage,
      },
      {
        path: 'my-builds',
        title: 'My builds',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('product/configurator/my-builds') },
        loadComponent: async () =>
          (await import('@marketplace/product/configurator/feature-my-builds'))
            .MyBuildsPage,
      },
      {
        path: 'shared-build/:id',
        title: 'Shared build',
        resolve: { page: pageLayout('product/configurator/shared-build') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/product/configurator/feature-shared-build'
            )
          ).SharedBuildPage,
      },
    ],
  },
];
