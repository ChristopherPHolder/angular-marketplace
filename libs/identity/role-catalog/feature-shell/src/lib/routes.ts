import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The roles and what they allow.
 * Only for people with `identity.role-catalog.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/role-catalog'),
      permissionGuard('identity.role-catalog.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Platform roles',
        resolve: { page: pageLayout('identity/role-catalog/platform-roles') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/role-catalog/feature-platform-roles'
            )
          ).PlatformRolesPage,
      },
      {
        path: 'platform-role/:id',
        title: 'Platform role',
        resolve: { page: pageLayout('identity/role-catalog/platform-role') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/role-catalog/feature-platform-role'
            )
          ).PlatformRolePage,
      },
      {
        path: 'create-a-platform-role',
        title: 'Create a platform role',
        resolve: {
          page: pageLayout('identity/role-catalog/create-a-platform-role'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/role-catalog/feature-create-a-platform-role'
            )
          ).CreateAPlatformRolePage,
      },
      {
        path: 'permission-matrix',
        title: 'Permission matrix',
        resolve: {
          page: pageLayout('identity/role-catalog/permission-matrix'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/role-catalog/feature-permission-matrix'
            )
          ).PermissionMatrixPage,
      },
      {
        path: 'compare-two-roles',
        title: 'Compare two roles',
        resolve: {
          page: pageLayout('identity/role-catalog/compare-two-roles'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/role-catalog/feature-compare-two-roles'
            )
          ).CompareTwoRolesPage,
      },
    ],
  },
];
