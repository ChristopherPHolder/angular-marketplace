import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The countries we sell into, and how each is doing.
 * Only for people with `cross-border.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/home'),
      permissionGuard('cross-border.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Destination countries',
        resolve: {
          page: pageLayout('cross-border/home/destination-countries'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/home/feature-destination-countries'
            )
          ).DestinationCountriesPage,
      },
      {
        path: 'country-file/:id',
        title: 'Country file',
        resolve: { page: pageLayout('cross-border/home/country-file') },
        loadComponent: async () =>
          (await import('@marketplace/cross-border/home/feature-country-file'))
            .CountryFilePage,
      },
      {
        path: 'open-a-destination',
        title: 'Open a destination',
        resolve: { page: pageLayout('cross-border/home/open-a-destination') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/home/feature-open-a-destination'
            )
          ).OpenADestinationPage,
      },
      {
        path: 'cross-border-overview',
        title: 'Cross-border overview',
        resolve: {
          page: pageLayout('cross-border/home/cross-border-overview'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/home/feature-cross-border-overview'
            )
          ).CrossBorderOverviewPage,
      },
      {
        path: 'pause-a-destination',
        title: 'Pause a destination',
        resolve: { page: pageLayout('cross-border/home/pause-a-destination') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/home/feature-pause-a-destination'
            )
          ).PauseADestinationPage,
      },
    ],
  },
];
