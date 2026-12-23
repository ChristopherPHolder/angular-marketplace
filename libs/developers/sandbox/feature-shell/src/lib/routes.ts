import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * A place to try things that breaks nothing.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/sandbox'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sandbox',
        resolve: { page: pageLayout('developers/sandbox/sandbox') },
        loadComponent: async () =>
          (await import('@marketplace/developers/sandbox/feature-sandbox'))
            .SandboxPage,
      },
      {
        path: 'test-data',
        title: 'Test data',
        resolve: { page: pageLayout('developers/sandbox/test-data') },
        loadComponent: async () =>
          (await import('@marketplace/developers/sandbox/feature-test-data'))
            .TestDataPage,
      },
    ],
  },
];
