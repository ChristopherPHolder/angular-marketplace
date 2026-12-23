import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Bundles of rights people are given.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('organization/roles'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Company roles',
        resolve: { page: pageLayout('organization/roles/company-roles') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/roles/feature-company-roles'
            )
          ).CompanyRolesPage,
      },
      {
        path: 'company-role/:id',
        title: 'Company role',
        resolve: { page: pageLayout('organization/roles/company-role') },
        loadComponent: async () =>
          (await import('@marketplace/organization/roles/feature-company-role'))
            .CompanyRolePage,
      },
      {
        path: 'create-a-company-role',
        title: 'Create a company role',
        resolve: {
          page: pageLayout('organization/roles/create-a-company-role'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/roles/feature-create-a-company-role'
            )
          ).CreateACompanyRolePage,
      },
      {
        path: 'permission-coverage',
        title: 'Permission coverage',
        resolve: { page: pageLayout('organization/roles/permission-coverage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/roles/feature-permission-coverage'
            )
          ).PermissionCoveragePage,
      },
      {
        path: 'assign-a-role-in-bulk',
        title: 'Assign a role in bulk',
        resolve: {
          page: pageLayout('organization/roles/assign-a-role-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/roles/feature-assign-a-role-in-bulk'
            )
          ).AssignARoleInBulkPage,
      },
    ],
  },
];
