import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Warnings when a figure moves.
 * Only for people with `reporting.alerts-on-data.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/alerts-on-data'),
      permissionGuard('reporting.alerts-on-data.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Data alerts',
        resolve: { page: pageLayout('reporting/alerts-on-data/data-alerts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/alerts-on-data/feature-data-alerts'
            )
          ).DataAlertsPage,
      },
      {
        path: 'data-alert/:id',
        title: 'Data alert',
        resolve: { page: pageLayout('reporting/alerts-on-data/data-alert') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/alerts-on-data/feature-data-alert'
            )
          ).DataAlertPage,
      },
      {
        path: 'watch-a-figure',
        title: 'Watch a figure',
        resolve: {
          page: pageLayout('reporting/alerts-on-data/watch-a-figure'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/alerts-on-data/feature-watch-a-figure'
            )
          ).WatchAFigurePage,
      },
      {
        path: 'alert-activity',
        title: 'Alert activity',
        resolve: {
          page: pageLayout('reporting/alerts-on-data/alert-activity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/alerts-on-data/feature-alert-activity'
            )
          ).AlertActivityPage,
      },
      {
        path: 'tune-a-threshold',
        title: 'Tune a threshold',
        resolve: {
          page: pageLayout('reporting/alerts-on-data/tune-a-threshold'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/alerts-on-data/feature-tune-a-threshold'
            )
          ).TuneAThresholdPage,
      },
    ],
  },
];
