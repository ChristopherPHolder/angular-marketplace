import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What we expect to earn, and what would change it.
 * Only for people with `commissions.revenue-planning.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/revenue-planning'),
      permissionGuard('commissions.revenue-planning.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Revenue scenarios',
        resolve: {
          page: pageLayout('commissions/revenue-planning/revenue-scenarios'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/revenue-planning/feature-revenue-scenarios'
            )
          ).RevenueScenariosPage,
      },
      {
        path: 'revenue-scenario/:id',
        title: 'Revenue scenario',
        resolve: {
          page: pageLayout('commissions/revenue-planning/revenue-scenario'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/revenue-planning/feature-revenue-scenario'
            )
          ).RevenueScenarioPage,
      },
      {
        path: 'model-a-scenario',
        title: 'Model a scenario',
        resolve: {
          page: pageLayout('commissions/revenue-planning/model-a-scenario'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/revenue-planning/feature-model-a-scenario'
            )
          ).ModelAScenarioPage,
      },
      {
        path: 'revenue-forecast',
        title: 'Revenue forecast',
        resolve: {
          page: pageLayout('commissions/revenue-planning/revenue-forecast'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/revenue-planning/feature-revenue-forecast'
            )
          ).RevenueForecastPage,
      },
      {
        path: 'set-revenue-targets',
        title: 'Set revenue targets',
        resolve: {
          page: pageLayout('commissions/revenue-planning/set-revenue-targets'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/revenue-planning/feature-set-revenue-targets'
            )
          ).SetRevenueTargetsPage,
      },
    ],
  },
];
