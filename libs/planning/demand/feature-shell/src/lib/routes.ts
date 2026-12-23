import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What we expect to sell.
 * Only for people with `planning.demand.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/demand'),
      permissionGuard('planning.demand.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Demand forecasts',
        resolve: { page: pageLayout('planning/demand/demand-forecasts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/demand/feature-demand-forecasts'
            )
          ).DemandForecastsPage,
      },
      {
        path: 'item-forecast/:id',
        title: 'Item forecast',
        resolve: { page: pageLayout('planning/demand/item-forecast') },
        loadComponent: async () =>
          (await import('@marketplace/planning/demand/feature-item-forecast'))
            .ItemForecastPage,
      },
      {
        path: 'override-a-forecast',
        title: 'Override a forecast',
        resolve: { page: pageLayout('planning/demand/override-a-forecast') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/demand/feature-override-a-forecast'
            )
          ).OverrideAForecastPage,
      },
      {
        path: 'forecast-accuracy',
        title: 'Forecast accuracy',
        resolve: { page: pageLayout('planning/demand/forecast-accuracy') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/demand/feature-forecast-accuracy'
            )
          ).ForecastAccuracyPage,
      },
      {
        path: 'add-an-event-effect',
        title: 'Add an event effect',
        resolve: { page: pageLayout('planning/demand/add-an-event-effect') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/demand/feature-add-an-event-effect'
            )
          ).AddAnEventEffectPage,
      },
    ],
  },
];
