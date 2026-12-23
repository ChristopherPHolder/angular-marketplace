import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * One ticket for many evenings.
 * Only for people with `venues.seasons.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/seasons'),
      permissionGuard('venues.seasons.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Season tickets',
        resolve: { page: pageLayout('venues/seasons/season-tickets') },
        loadComponent: async () =>
          (await import('@marketplace/venues/seasons/feature-season-tickets'))
            .SeasonTicketsPage,
      },
      {
        path: 'season-ticket/:id',
        title: 'Season ticket',
        resolve: { page: pageLayout('venues/seasons/season-ticket') },
        loadComponent: async () =>
          (await import('@marketplace/venues/seasons/feature-season-ticket'))
            .SeasonTicketPage,
      },
      {
        path: 'set-up-a-season-ticket',
        title: 'Set up a season ticket',
        resolve: { page: pageLayout('venues/seasons/set-up-a-season-ticket') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/venues/seasons/feature-set-up-a-season-ticket'
            )
          ).SetUpASeasonTicketPage,
      },
    ],
  },
];
