import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the restrictions of a page show.
 * Only for people with `cross-border.restrictions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/restrictions'),
      permissionGuard('cross-border.restrictions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Trade restrictions',
        resolve: {
          page: pageLayout('cross-border/restrictions/trade-restrictions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/restrictions/feature-trade-restrictions'
            )
          ).TradeRestrictionsPage,
      },
      {
        path: 'trade-restriction/:id',
        title: 'Trade restriction',
        resolve: {
          page: pageLayout('cross-border/restrictions/trade-restriction'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/restrictions/feature-trade-restriction'
            )
          ).TradeRestrictionPage,
      },
      {
        path: 'add-a-restriction',
        title: 'Add a restriction',
        resolve: {
          page: pageLayout('cross-border/restrictions/add-a-restriction'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/restrictions/feature-add-a-restriction'
            )
          ).AddARestrictionPage,
      },
      {
        path: 'blocked-demand',
        title: 'Blocked demand',
        resolve: {
          page: pageLayout('cross-border/restrictions/blocked-demand'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/restrictions/feature-blocked-demand'
            )
          ).BlockedDemandPage,
      },
      {
        path: 'request-a-license-check',
        title: 'Request a license check',
        resolve: {
          page: pageLayout('cross-border/restrictions/request-a-license-check'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/restrictions/feature-request-a-license-check'
            )
          ).RequestALicenseCheckPage,
      },
    ],
  },
];
