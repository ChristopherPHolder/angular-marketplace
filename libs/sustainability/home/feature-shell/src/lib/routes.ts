import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Work that shrinks the footprint, and whether it does.
 * Only for people with `sustainability.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sustainability/home'),
      permissionGuard('sustainability.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sustainability initiatives',
        resolve: {
          page: pageLayout('sustainability/home/sustainability-initiatives'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/home/feature-sustainability-initiatives'
            )
          ).SustainabilityInitiativesPage,
      },
      {
        path: 'initiative/:id',
        title: 'Initiative',
        resolve: { page: pageLayout('sustainability/home/initiative') },
        loadComponent: async () =>
          (await import('@marketplace/sustainability/home/feature-initiative'))
            .InitiativePage,
      },
      {
        path: 'start-an-initiative',
        title: 'Start an initiative',
        resolve: {
          page: pageLayout('sustainability/home/start-an-initiative'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/home/feature-start-an-initiative'
            )
          ).StartAnInitiativePage,
      },
      {
        path: 'footprint-overview',
        title: 'Footprint overview',
        resolve: { page: pageLayout('sustainability/home/footprint-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/home/feature-footprint-overview'
            )
          ).FootprintOverviewPage,
      },
      {
        path: 'report-progress',
        title: 'Report progress',
        resolve: { page: pageLayout('sustainability/home/report-progress') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sustainability/home/feature-report-progress'
            )
          ).ReportProgressPage,
      },
    ],
  },
];
