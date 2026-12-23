import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Signing in with a company account.
 * Only for people with `identity.single-sign-on.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('identity/single-sign-on'),
      permissionGuard('identity.single-sign-on.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Identity providers',
        resolve: {
          page: pageLayout('identity/single-sign-on/identity-providers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/single-sign-on/feature-identity-providers'
            )
          ).IdentityProvidersPage,
      },
      {
        path: 'identity-provider/:id',
        title: 'Identity provider',
        resolve: {
          page: pageLayout('identity/single-sign-on/identity-provider'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/single-sign-on/feature-identity-provider'
            )
          ).IdentityProviderPage,
      },
      {
        path: 'add-an-identity-provider',
        title: 'Add an identity provider',
        resolve: {
          page: pageLayout('identity/single-sign-on/add-an-identity-provider'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/single-sign-on/feature-add-an-identity-provider'
            )
          ).AddAnIdentityProviderPage,
      },
      {
        path: 'sign-on-success',
        title: 'Sign-on success',
        resolve: {
          page: pageLayout('identity/single-sign-on/sign-on-success'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/single-sign-on/feature-sign-on-success'
            )
          ).SignOnSuccessPage,
      },
      {
        path: 'map-sign-on-claims',
        title: 'Map sign-on claims',
        resolve: {
          page: pageLayout('identity/single-sign-on/map-sign-on-claims'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/identity/single-sign-on/feature-map-sign-on-claims'
            )
          ).MapSignOnClaimsPage,
      },
    ],
  },
];
