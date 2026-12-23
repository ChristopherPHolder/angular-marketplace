import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the receiving of a page show.
 * Only for people with `returns-center.receiving.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/receiving'),
      permissionGuard('returns-center.receiving.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Inbound returns',
        resolve: {
          page: pageLayout('returns-center/receiving/inbound-returns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/receiving/feature-inbound-returns'
            )
          ).InboundReturnsPage,
      },
      {
        path: 'inbound-return/:id',
        title: 'Inbound return',
        resolve: {
          page: pageLayout('returns-center/receiving/inbound-return'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/receiving/feature-inbound-return'
            )
          ).InboundReturnPage,
      },
      {
        path: 'receive-a-return',
        title: 'Receive a return',
        resolve: {
          page: pageLayout('returns-center/receiving/receive-a-return'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/receiving/feature-receive-a-return'
            )
          ).ReceiveAReturnPage,
      },
      {
        path: 'inbound-volume',
        title: 'Inbound volume',
        resolve: {
          page: pageLayout('returns-center/receiving/inbound-volume'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/receiving/feature-inbound-volume'
            )
          ).InboundVolumePage,
      },
      {
        path: 'flag-a-wrong-item',
        title: 'Flag a wrong item',
        resolve: {
          page: pageLayout('returns-center/receiving/flag-a-wrong-item'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/receiving/feature-flag-a-wrong-item'
            )
          ).FlagAWrongItemPage,
      },
    ],
  },
];
