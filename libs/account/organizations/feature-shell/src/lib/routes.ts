import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Buying for a company.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('account/organizations'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Company account',
        resolve: { page: pageLayout('account/organizations/company-account') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/account/organizations/feature-company-account'
            )
          ).CompanyAccountPage,
      },
      {
        path: 'company-members',
        title: 'Company members',
        resolve: { page: pageLayout('account/organizations/company-members') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/account/organizations/feature-company-members'
            )
          ).CompanyMembersPage,
      },
      {
        path: 'approvals',
        title: 'Approvals',
        resolve: { page: pageLayout('account/organizations/approvals') },
        loadComponent: async () =>
          (await import('@marketplace/account/organizations/feature-approvals'))
            .ApprovalsPage,
      },
    ],
  },
];
