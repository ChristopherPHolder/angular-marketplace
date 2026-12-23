import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the labels badges of a page show.
 * Only for people with `merchandising.labels-badges.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('merchandising/labels-badges'),
      permissionGuard('merchandising.labels-badges.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Badges',
        resolve: { page: pageLayout('merchandising/labels-badges/badges') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/labels-badges/feature-badges'
            )
          ).BadgesPage,
      },
      {
        path: 'badge/:id',
        title: 'Badge',
        resolve: { page: pageLayout('merchandising/labels-badges/badge') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/labels-badges/feature-badge'
            )
          ).BadgePage,
      },
      {
        path: 'design-a-badge',
        title: 'Design a badge',
        resolve: {
          page: pageLayout('merchandising/labels-badges/design-a-badge'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/labels-badges/feature-design-a-badge'
            )
          ).DesignABadgePage,
      },
      {
        path: 'badge-effect',
        title: 'Badge effect',
        resolve: {
          page: pageLayout('merchandising/labels-badges/badge-effect'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/labels-badges/feature-badge-effect'
            )
          ).BadgeEffectPage,
      },
      {
        path: 'assign-badges-by-rule',
        title: 'Assign badges by rule',
        resolve: {
          page: pageLayout('merchandising/labels-badges/assign-badges-by-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/merchandising/labels-badges/feature-assign-badges-by-rule'
            )
          ).AssignBadgesByRulePage,
      },
    ],
  },
];
