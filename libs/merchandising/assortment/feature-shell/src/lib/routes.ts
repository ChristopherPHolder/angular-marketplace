import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Which goods are carried, and how much choice there is.
 * Only for people with `merchandising.assortment.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/assortment'),
      permissionGuard('merchandising.assortment.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Assortment plans',
        resolve: {
          page: pageLayout('merchandising/assortment/assortment-plans'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/assortment/feature-assortment-plans'
            )
          ).AssortmentPlansPage,
      },
      {
        path: 'assortment-plan/:id',
        title: 'Assortment plan',
        resolve: {
          page: pageLayout('merchandising/assortment/assortment-plan'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/assortment/feature-assortment-plan'
            )
          ).AssortmentPlanPage,
      },
      {
        path: 'build-an-assortment',
        title: 'Build an assortment',
        resolve: {
          page: pageLayout('merchandising/assortment/build-an-assortment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/assortment/feature-build-an-assortment'
            )
          ).BuildAnAssortmentPage,
      },
      {
        path: 'assortment-breadth',
        title: 'Assortment breadth',
        resolve: {
          page: pageLayout('merchandising/assortment/assortment-breadth'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/assortment/feature-assortment-breadth'
            )
          ).AssortmentBreadthPage,
      },
      {
        path: 'drop-a-range',
        title: 'Drop a range',
        resolve: { page: pageLayout('merchandising/assortment/drop-a-range') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/assortment/feature-drop-a-range'
            )
          ).DropARangePage,
      },
    ],
  },
];
