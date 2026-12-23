import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How people must prove who they are.
 * Only for people with `identity.authentication-policy.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/authentication-policy'),
      permissionGuard('identity.authentication-policy.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sign-in policies',
        resolve: {
          page: pageLayout('identity/authentication-policy/sign-in-policies'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/authentication-policy/feature-sign-in-policies'
            )
          ).SignInPoliciesPage,
      },
      {
        path: 'sign-in-policy/:id',
        title: 'Sign-in policy',
        resolve: {
          page: pageLayout('identity/authentication-policy/sign-in-policy'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/authentication-policy/feature-sign-in-policy'
            )
          ).SignInPolicyPage,
      },
      {
        path: 'write-a-sign-in-policy',
        title: 'Write a sign-in policy',
        resolve: {
          page: pageLayout(
            'identity/authentication-policy/write-a-sign-in-policy',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/authentication-policy/feature-write-a-sign-in-policy'
            )
          ).WriteASignInPolicyPage,
      },
      {
        path: 'second-factor-adoption',
        title: 'Second factor adoption',
        resolve: {
          page: pageLayout(
            'identity/authentication-policy/second-factor-adoption',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/authentication-policy/feature-second-factor-adoption'
            )
          ).SecondFactorAdoptionPage,
      },
      {
        path: 'reset-a-second-factor',
        title: 'Reset a second factor',
        resolve: {
          page: pageLayout(
            'identity/authentication-policy/reset-a-second-factor',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/authentication-policy/feature-reset-a-second-factor'
            )
          ).ResetASecondFactorPage,
      },
    ],
  },
];
