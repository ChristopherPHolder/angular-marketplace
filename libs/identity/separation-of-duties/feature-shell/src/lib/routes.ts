import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Rights that must not meet in one person.
 * Only for people with `identity.separation-of-duties.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/separation-of-duties'),
      permissionGuard('identity.separation-of-duties.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Conflict rules',
        resolve: {
          page: pageLayout('identity/separation-of-duties/conflict-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/separation-of-duties/feature-conflict-rules'
            )
          ).ConflictRulesPage,
      },
      {
        path: 'conflict-rule/:id',
        title: 'Conflict rule',
        resolve: {
          page: pageLayout('identity/separation-of-duties/conflict-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/separation-of-duties/feature-conflict-rule'
            )
          ).ConflictRulePage,
      },
      {
        path: 'define-a-conflict',
        title: 'Define a conflict',
        resolve: {
          page: pageLayout('identity/separation-of-duties/define-a-conflict'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/separation-of-duties/feature-define-a-conflict'
            )
          ).DefineAConflictPage,
      },
      {
        path: 'conflicts-found',
        title: 'Conflicts found',
        resolve: {
          page: pageLayout('identity/separation-of-duties/conflicts-found'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/separation-of-duties/feature-conflicts-found'
            )
          ).ConflictsFoundPage,
      },
      {
        path: 'grant-an-exception',
        title: 'Grant an exception',
        resolve: {
          page: pageLayout('identity/separation-of-duties/grant-an-exception'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/separation-of-duties/feature-grant-an-exception'
            )
          ).GrantAnExceptionPage,
      },
    ],
  },
];
