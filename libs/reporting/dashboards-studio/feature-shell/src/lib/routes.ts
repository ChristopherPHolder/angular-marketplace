import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Screens made of several reports.
 * Only for people with `reporting.dashboards-studio.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('reporting/dashboards-studio'),
      permissionGuard('reporting.dashboards-studio.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Custom dashboards',
        resolve: {
          page: pageLayout('reporting/dashboards-studio/custom-dashboards'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/dashboards-studio/feature-custom-dashboards'
            )
          ).CustomDashboardsPage,
      },
      {
        path: 'custom-dashboard/:id',
        title: 'Custom dashboard',
        resolve: {
          page: pageLayout('reporting/dashboards-studio/custom-dashboard'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/dashboards-studio/feature-custom-dashboard'
            )
          ).CustomDashboardPage,
      },
      {
        path: 'design-a-dashboard',
        title: 'Design a dashboard',
        resolve: {
          page: pageLayout('reporting/dashboards-studio/design-a-dashboard'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/dashboards-studio/feature-design-a-dashboard'
            )
          ).DesignADashboardPage,
      },
      {
        path: 'dashboard-adoption',
        title: 'Dashboard adoption',
        resolve: {
          page: pageLayout('reporting/dashboards-studio/dashboard-adoption'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/dashboards-studio/feature-dashboard-adoption'
            )
          ).DashboardAdoptionPage,
      },
      {
        path: 'share-a-dashboard',
        title: 'Share a dashboard',
        resolve: {
          page: pageLayout('reporting/dashboards-studio/share-a-dashboard'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/reporting/dashboards-studio/feature-share-a-dashboard'
            )
          ).ShareADashboardPage,
      },
    ],
  },
];
