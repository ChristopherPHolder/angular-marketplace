import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Where the people who write and publish start their day.
 * Only for people with `content.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/home'),
      permissionGuard('content.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Content home',
        resolve: { page: pageLayout('content/home/content-home') },
        loadComponent: async () =>
          (await import('@marketplace/content/home/feature-content-home'))
            .ContentHomePage,
      },
    ],
  },
];
