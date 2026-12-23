import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the disposition of a page show.
 * Only for people with `returns-center.disposition.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/disposition'),
      permissionGuard('returns-center.disposition.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Disposition lots',
        resolve: {
          page: pageLayout('returns-center/disposition/disposition-lots'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/disposition/feature-disposition-lots'
            )
          ).DispositionLotsPage,
      },
      {
        path: 'disposition-lot/:id',
        title: 'Disposition lot',
        resolve: {
          page: pageLayout('returns-center/disposition/disposition-lot'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/disposition/feature-disposition-lot'
            )
          ).DispositionLotPage,
      },
      {
        path: 'choose-a-disposition',
        title: 'Choose a disposition',
        resolve: {
          page: pageLayout('returns-center/disposition/choose-a-disposition'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/disposition/feature-choose-a-disposition'
            )
          ).ChooseADispositionPage,
      },
      {
        path: 'recovered-value',
        title: 'Recovered value',
        resolve: {
          page: pageLayout('returns-center/disposition/recovered-value'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/disposition/feature-recovered-value'
            )
          ).RecoveredValuePage,
      },
      {
        path: 'send-to-a-liquidator',
        title: 'Send to a liquidator',
        resolve: {
          page: pageLayout('returns-center/disposition/send-to-a-liquidator'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/disposition/feature-send-to-a-liquidator'
            )
          ).SendToALiquidatorPage,
      },
    ],
  },
];
