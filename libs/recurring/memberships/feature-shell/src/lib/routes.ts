import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Tiers that give members more.
 * Only for people with `recurring.memberships.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/memberships'),
      permissionGuard('recurring.memberships.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Member tiers',
        resolve: { page: pageLayout('recurring/memberships/member-tiers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/memberships/feature-member-tiers'
            )
          ).MemberTiersPage,
      },
      {
        path: 'member-tier/:id',
        title: 'Member tier',
        resolve: { page: pageLayout('recurring/memberships/member-tier') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/memberships/feature-member-tier'
            )
          ).MemberTierPage,
      },
      {
        path: 'create-a-member-tier',
        title: 'Create a member tier',
        resolve: {
          page: pageLayout('recurring/memberships/create-a-member-tier'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/memberships/feature-create-a-member-tier'
            )
          ).CreateAMemberTierPage,
      },
      {
        path: 'membership-value',
        title: 'Membership value',
        resolve: { page: pageLayout('recurring/memberships/membership-value') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/memberships/feature-membership-value'
            )
          ).MembershipValuePage,
      },
      {
        path: 'move-members-between-tiers',
        title: 'Move members between tiers',
        resolve: {
          page: pageLayout('recurring/memberships/move-members-between-tiers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/memberships/feature-move-members-between-tiers'
            )
          ).MoveMembersBetweenTiersPage,
      },
    ],
  },
];
