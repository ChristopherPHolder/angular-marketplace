import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Pages that a campaign leads to.
 * Only for people with `marketing.landing-pages.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/landing-pages'),
      permissionGuard('marketing.landing-pages.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Landing pages',
        resolve: { page: pageLayout('marketing/landing-pages/landing-pages') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/landing-pages/feature-landing-pages'
            )
          ).LandingPagesPage,
      },
      {
        path: 'landing-page/:id',
        title: 'Landing page',
        resolve: { page: pageLayout('marketing/landing-pages/landing-page') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/landing-pages/feature-landing-page'
            )
          ).LandingPagePage,
      },
      {
        path: 'landing-page-editor/:id',
        title: 'Landing page editor',
        resolve: {
          page: pageLayout('marketing/landing-pages/landing-page-editor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/landing-pages/feature-landing-page-editor'
            )
          ).LandingPageEditorPage,
      },
    ],
  },
];
