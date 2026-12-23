import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What a merchandiser has to do today, and what the storefront shows.
 * Only for people with `merchandising.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/home'),
      permissionGuard('merchandising.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Merchandising tasks',
        resolve: { page: pageLayout('merchandising/home/merchandising-tasks') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/home/feature-merchandising-tasks'
            )
          ).MerchandisingTasksPage,
      },
      {
        path: 'merchandising-task/:id',
        title: 'Merchandising task',
        resolve: { page: pageLayout('merchandising/home/merchandising-task') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/home/feature-merchandising-task'
            )
          ).MerchandisingTaskPage,
      },
      {
        path: 'create-a-merchandising-task',
        title: 'Create a merchandising task',
        resolve: {
          page: pageLayout('merchandising/home/create-a-merchandising-task'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/home/feature-create-a-merchandising-task'
            )
          ).CreateAMerchandisingTaskPage,
      },
      {
        path: 'storefront-overview',
        title: 'Storefront overview',
        resolve: { page: pageLayout('merchandising/home/storefront-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/home/feature-storefront-overview'
            )
          ).StorefrontOverviewPage,
      },
      {
        path: 'plan-the-week',
        title: 'Plan the week',
        resolve: { page: pageLayout('merchandising/home/plan-the-week') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/home/feature-plan-the-week'
            )
          ).PlanTheWeekPage,
      },
    ],
  },
];
