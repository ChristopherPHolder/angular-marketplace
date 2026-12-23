import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the drop off of a page show.
 * Only for people with `returns-center.drop-off.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/drop-off'),
      permissionGuard('returns-center.drop-off.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Drop-off locations',
        resolve: {
          page: pageLayout('returns-center/drop-off/drop-off-locations'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/drop-off/feature-drop-off-locations'
            )
          ).DropOffLocationsPage,
      },
      {
        path: 'drop-off-location/:id',
        title: 'Drop-off location',
        resolve: {
          page: pageLayout('returns-center/drop-off/drop-off-location'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/drop-off/feature-drop-off-location'
            )
          ).DropOffLocationPage,
      },
      {
        path: 'add-a-drop-off-location',
        title: 'Add a drop-off location',
        resolve: {
          page: pageLayout('returns-center/drop-off/add-a-drop-off-location'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/drop-off/feature-add-a-drop-off-location'
            )
          ).AddADropOffLocationPage,
      },
      {
        path: 'drop-off-volume',
        title: 'Drop-off volume',
        resolve: {
          page: pageLayout('returns-center/drop-off/drop-off-volume'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/drop-off/feature-drop-off-volume'
            )
          ).DropOffVolumePage,
      },
      {
        path: 'schedule-a-collection',
        title: 'Schedule a collection',
        resolve: {
          page: pageLayout('returns-center/drop-off/schedule-a-collection'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/drop-off/feature-schedule-a-collection'
            )
          ).ScheduleACollectionPage,
      },
    ],
  },
];
