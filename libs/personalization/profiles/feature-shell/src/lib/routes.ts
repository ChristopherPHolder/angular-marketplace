import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What we know about one visitor.
 * Only for people with `personalization.profiles.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/profiles'),
      permissionGuard('personalization.profiles.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Visitor profiles',
        resolve: {
          page: pageLayout('personalization/profiles/visitor-profiles'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/profiles/feature-visitor-profiles'
            )
          ).VisitorProfilesPage,
      },
      {
        path: 'visitor-profile/:id',
        title: 'Visitor profile',
        resolve: {
          page: pageLayout('personalization/profiles/visitor-profile'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/profiles/feature-visitor-profile'
            )
          ).VisitorProfilePage,
      },
      {
        path: 'merge-two-profiles',
        title: 'Merge two profiles',
        resolve: {
          page: pageLayout('personalization/profiles/merge-two-profiles'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/profiles/feature-merge-two-profiles'
            )
          ).MergeTwoProfilesPage,
      },
      {
        path: 'identity-resolution',
        title: 'Identity resolution',
        resolve: {
          page: pageLayout('personalization/profiles/identity-resolution'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/profiles/feature-identity-resolution'
            )
          ).IdentityResolutionPage,
      },
      {
        path: 'forget-a-visitor',
        title: 'Forget a visitor',
        resolve: {
          page: pageLayout('personalization/profiles/forget-a-visitor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/profiles/feature-forget-a-visitor'
            )
          ).ForgetAVisitorPage,
      },
    ],
  },
];
