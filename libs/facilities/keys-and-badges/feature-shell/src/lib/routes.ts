import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who can open which door.
 * Only for people with `facilities.keys-and-badges.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/keys-and-badges'),
      permissionGuard('facilities.keys-and-badges.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Access badges',
        resolve: {
          page: pageLayout('facilities/keys-and-badges/access-badges'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/keys-and-badges/feature-access-badges'
            )
          ).AccessBadgesPage,
      },
      {
        path: 'access-badge/:id',
        title: 'Access badge',
        resolve: {
          page: pageLayout('facilities/keys-and-badges/access-badge'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/keys-and-badges/feature-access-badge'
            )
          ).AccessBadgePage,
      },
      {
        path: 'issue-a-badge',
        title: 'Issue a badge',
        resolve: {
          page: pageLayout('facilities/keys-and-badges/issue-a-badge'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/keys-and-badges/feature-issue-a-badge'
            )
          ).IssueABadgePage,
      },
      {
        path: 'badge-holdings',
        title: 'Badge holdings',
        resolve: {
          page: pageLayout('facilities/keys-and-badges/badge-holdings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/keys-and-badges/feature-badge-holdings'
            )
          ).BadgeHoldingsPage,
      },
      {
        path: 'report-a-lost-badge',
        title: 'Report a lost badge',
        resolve: {
          page: pageLayout('facilities/keys-and-badges/report-a-lost-badge'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/keys-and-badges/feature-report-a-lost-badge'
            )
          ).ReportALostBadgePage,
      },
    ],
  },
];
