import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Price lists with pictures that dealers order from.
 * Only for people with `wholesale.line-sheets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/line-sheets'),
      permissionGuard('wholesale.line-sheets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Line sheets',
        resolve: { page: pageLayout('wholesale/line-sheets/line-sheets') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/line-sheets/feature-line-sheets'
            )
          ).LineSheetsPage,
      },
      {
        path: 'line-sheet/:id',
        title: 'Line sheet',
        resolve: { page: pageLayout('wholesale/line-sheets/line-sheet') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/line-sheets/feature-line-sheet'
            )
          ).LineSheetPage,
      },
      {
        path: 'compose-a-line-sheet',
        title: 'Compose a line sheet',
        resolve: {
          page: pageLayout('wholesale/line-sheets/compose-a-line-sheet'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/line-sheets/feature-compose-a-line-sheet'
            )
          ).ComposeALineSheetPage,
      },
      {
        path: 'line-sheet-reach',
        title: 'Line sheet reach',
        resolve: { page: pageLayout('wholesale/line-sheets/line-sheet-reach') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/line-sheets/feature-line-sheet-reach'
            )
          ).LineSheetReachPage,
      },
      {
        path: 'schedule-a-release',
        title: 'Schedule a release',
        resolve: {
          page: pageLayout('wholesale/line-sheets/schedule-a-release'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/line-sheets/feature-schedule-a-release'
            )
          ).ScheduleAReleasePage,
      },
    ],
  },
];
