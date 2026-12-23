import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The company itself and the accounts under it.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/home'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Company accounts',
        resolve: { page: pageLayout('organization/home/company-accounts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/home/feature-company-accounts'
            )
          ).CompanyAccountsPage,
      },
      {
        path: 'company-account/:id',
        title: 'Company account',
        resolve: { page: pageLayout('organization/home/company-account') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/home/feature-company-account'
            )
          ).CompanyAccountPage,
      },
      {
        path: 'register-a-subsidiary',
        title: 'Register a subsidiary',
        resolve: {
          page: pageLayout('organization/home/register-a-subsidiary'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/home/feature-register-a-subsidiary'
            )
          ).RegisterASubsidiaryPage,
      },
      {
        path: 'organization-overview',
        title: 'Organization overview',
        resolve: {
          page: pageLayout('organization/home/organization-overview'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/home/feature-organization-overview'
            )
          ).OrganizationOverviewPage,
      },
      {
        path: 'merge-two-accounts',
        title: 'Merge two accounts',
        resolve: { page: pageLayout('organization/home/merge-two-accounts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/home/feature-merge-two-accounts'
            )
          ).MergeTwoAccountsPage,
      },
    ],
  },
];
