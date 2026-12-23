import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * People who may act for the company.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/members'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Company members',
        resolve: { page: pageLayout('organization/members/company-members') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/members/feature-company-members'
            )
          ).CompanyMembersPage,
      },
      {
        path: 'company-member/:id',
        title: 'Company member',
        resolve: { page: pageLayout('organization/members/company-member') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/members/feature-company-member'
            )
          ).CompanyMemberPage,
      },
      {
        path: 'invite-a-member',
        title: 'Invite a member',
        resolve: { page: pageLayout('organization/members/invite-a-member') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/members/feature-invite-a-member'
            )
          ).InviteAMemberPage,
      },
      {
        path: 'member-activity',
        title: 'Member activity',
        resolve: { page: pageLayout('organization/members/member-activity') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/members/feature-member-activity'
            )
          ).MemberActivityPage,
      },
      {
        path: 'change-member-access',
        title: 'Change member access',
        resolve: {
          page: pageLayout('organization/members/change-member-access'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/members/feature-change-member-access'
            )
          ).ChangeMemberAccessPage,
      },
    ],
  },
];
